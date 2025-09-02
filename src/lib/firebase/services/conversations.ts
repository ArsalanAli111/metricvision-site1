
import { db } from '@/lib/firebase/config';
import { collection, query, where, onSnapshot, addDoc, serverTimestamp, orderBy, limit } from 'firebase/firestore';
import type { Conversation, Message } from '@/types/messages';


/**
 * Fetches and listens to the conversations for a specific user.
 * @param userEmail - The email of the user whose conversations to fetch.
 * @param callback - The function to call with the conversations list.
 * @returns An unsubscribe function for the snapshot listener.
 */
export function getConversationsForUser(userEmail: string, callback: (conversations: Conversation[]) => void) {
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
 */
export async function sendMessage(conversationId: string, senderId: string, text: string) {
    const messagesRef = collection(db, 'conversations', conversationId, 'messages');
    await addDoc(messagesRef, {
        senderId: senderId,
        text: text,
        timestamp: serverTimestamp(),
    });
    // We could also update the lastMessage on the conversation document here
}
