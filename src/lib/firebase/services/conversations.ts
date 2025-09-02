
import { db } from '@/lib/firebase/config';
import { collection, query, where, onSnapshot, addDoc, serverTimestamp, orderBy, updateDoc, doc, getDocs, limit, startAt, endAt } from 'firebase/firestore';
import type { Conversation, Message, Participant } from '@/types/messages';
import type { User } from '@/types';


/**
 * Fetches and listens to the conversations for a specific user.
 * Can also search for other users to start a new conversation.
 * @param userEmail - The email of the user whose conversations to fetch.
 * @param userRole - The role of the current user.
 * @param callback - The function to call with the conversations list.
 * @param searchQuery - Optional search query to find new users to chat with.
 * @returns An unsubscribe function for the snapshot listener.
 */
export function getConversationsForUser(
    userEmail: string, 
    userRole: User['role'],
    callback: (conversations: Conversation[]) => void,
    searchQuery?: string
) {
    // If there is a search query (and user is an instructor), search for students instead.
    if (searchQuery && userRole === 'Instructor') {
        const usersRef = collection(db, 'users');
        // A simple prefix search. A real implementation would use a dedicated search service.
        const q = query(
            usersRef, 
            where('role', '==', 'Student'),
            orderBy('name'),
            startAt(searchQuery),
            endAt(searchQuery + '\uf8ff'),
            limit(10)
        );

        getDocs(q).then(snapshot => {
            const users = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as User));
            const potentialConversations: Conversation[] = users.map(u => ({
                id: '', // No ID yet, as it doesn't exist
                participantEmails: [userEmail, u.email],
                participants: [
                    { email: u.email, name: u.name, avatar: u.avatar },
                    // In a real app, you'd fetch the current user's full participant object
                    { email: userEmail, name: 'You', avatar: '' } 
                ],
                lastMessage: 'Click to start a conversation',
                lastMessageTimestamp: '',
                unreadCount: 0,
            }));
            callback(potentialConversations);
        });
        // Return a dummy unsubscribe function as this is a one-time query
        return () => {};
    }

    const q = query(collection(db, 'conversations'), where('participantEmails', 'array-contains', userEmail));

    const unsubscribe = onSnapshot(q, (querySnapshot) => {
        const conversations: Conversation[] = [];
        querySnapshot.forEach((doc) => {
            conversations.push({ id: doc.id, ...doc.data() } as Conversation);
        });
        callback(conversations);
    });

    return unsubscribe;
}

/**
 * Creates a new conversation document in Firestore.
 * @param participants - An array of participant objects.
 * @returns The ID of the newly created conversation.
 */
export async function createConversation(participants: Participant[]): Promise<string | null> {
    try {
        const conversationsRef = collection(db, 'conversations');
        const docRef = await addDoc(conversationsRef, {
            participantEmails: participants.map(p => p.email),
            participants: participants,
            lastMessage: "Conversation started.",
            lastMessageTimestamp: serverTimestamp(),
            unreadCount: 0,
        });
        return docRef.id;
    } catch (error) {
        console.error("Error creating conversation: ", error);
        return null;
    }
}


/**
 * Fetches and listens to messages for a specific conversation.
 * @param conversationId - The ID of the conversation.
 * @param callback - The function to call with the messages list.
 * @returns An unsubscribe function for the snapshot listener.
 */
export function getMessagesForConversation(conversationId: string, callback: (messages: Message[]) => void) {
    const messagesRef = collection(db, 'conversations', conversationId, 'messages');
    const q = query(messagesRef, orderBy('timestamp', 'asc'));

    const unsubscribe = onSnapshot(q, (querySnapshot) => {
        const messages: Message[] = [];
        querySnapshot.forEach((doc) => {
             const data = doc.data();
             messages.push({ 
                id: doc.id, 
                text: data.text,
                senderId: data.senderId,
                // Convert Firestore Timestamp to a simple string or number
                timestamp: data.timestamp?.toDate().toISOString() || new Date().toISOString() 
            } as Message);
        });
        callback(messages);
    });

    return unsubscribe;
}

/**
 * Sends a new message in a conversation.
 * @param conversationId - The ID of the conversation to send the message to.
 * @param senderId - The email of the message sender.
 * @param text - The content of the message.
 * @param participants - The participants of the conversation.
 */
export async function sendMessage(conversationId: string, senderId: string, text: string, participants: Participant[]) {
    // 1. Add the new message to the messages subcollection
    const messagesRef = collection(db, 'conversations', conversationId, 'messages');
    await addDoc(messagesRef, {
        senderId: senderId,
        text: text,
        timestamp: serverTimestamp(),
    });

    // 2. Update the lastMessage field on the parent conversation document
    const conversationRef = doc(db, 'conversations', conversationId);
    await updateDoc(conversationRef, {
        lastMessage: text,
        lastMessageTimestamp: serverTimestamp(),
        // This is a simplified unread count. A real implementation would be more complex.
        unreadCount: 1, 
        // Ensure participants are up-to-date
        participants: participants,
        participantEmails: participants.map(p => p.email),
    });
}
