
export interface Participant {
    email: string;
    name: string;
    avatar: string;
}

export interface Conversation {
    id: string;
    participantEmails: string[];
    participants: Participant[];
    lastMessage?: string;
    lastMessageTimestamp?: string;
    unreadCount: number;
}

export interface Message {
    id: string;
    senderId: string; // This will be the user's email
    text: string;
    timestamp: string; // Stored as ISO string
}
