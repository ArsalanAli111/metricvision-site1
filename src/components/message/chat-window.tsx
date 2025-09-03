
'use client';

import * as React from "react"
import { Card } from "@/components/ui/card"
import { ConversationList } from "./conversation-list"
import { ChatHeader } from "./chat-header"
import { ChatMessages } from "./chat-messages"
import { MessageInput } from "./message-input"
import { useToast } from "@/hooks/use-toast";
import type { Conversation, Message, Participant } from "@/types/messages";
import { useAuth } from "@/context/auth-context";

const dummyConversations: Conversation[] = [
    {
        id: 'convo_1',
        participantEmails: ['student1@example.com', 'instructor1@example.com'],
        participants: [
            { email: 'student1@example.com', name: 'Olivia Martin', avatar: 'https://i.pravatar.cc/150?u=a042581f4e29026704d' },
            { email: 'instructor1@example.com', name: 'Maria Garcia', avatar: 'https://picsum.photos/id/1027/100/100' }
        ],
        lastMessage: 'Sure, I can help with that. What are you having trouble with?',
        lastMessageTimestamp: new Date(Date.now() - 5 * 60 * 1000).toISOString(),
        unreadCount: 0,
    },
    {
        id: 'convo_2',
        participantEmails: ['student1@example.com', 'instructor2@example.com'],
        participants: [
            { email: 'student1@example.com', name: 'Olivia Martin', avatar: 'https://i.pravatar.cc/150?u=a042581f4e29026704d' },
            { email: 'instructor2@example.com', name: 'Jean Dupont', avatar: 'https://picsum.photos/id/1005/100/100' }
        ],
        lastMessage: 'See you in the review session tomorrow!',
        lastMessageTimestamp: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
        unreadCount: 1,
    }
];

const dummyMessages: { [key: string]: Message[] } = {
    'convo_1': [
        { id: 'msg1', senderId: 'student1@example.com', text: 'Hi Maria, I have a question about the subjunctive mood.', timestamp: new Date(Date.now() - 10 * 60 * 1000).toISOString() },
        { id: 'msg2', senderId: 'instructor1@example.com', text: 'Sure, I can help with that. What are you having trouble with?', timestamp: new Date(Date.now() - 5 * 60 * 1000).toISOString() }
    ],
    'convo_2': [
        { id: 'msg3', senderId: 'instructor2@example.com', text: 'See you in the review session tomorrow!', timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString() }
    ]
};


export function ChatWindow() {
  const [conversations, setConversations] = React.useState<Conversation[]>([]);
  const [activeConversation, setActiveConversation] = React.useState<Conversation | null>(null);
  const [messages, setMessages] = React.useState<Message[]>([]);
  const [isLoadingConversations, setIsLoadingConversations] = React.useState(true);
  const [isLoadingMessages, setIsLoadingMessages] = React.useState(false);
  const { toast } = useToast();
  const { user } = useAuth();
  const [searchQuery, setSearchQuery] = React.useState('');

  // Fetch initial conversations and search results
  React.useEffect(() => {
    if (!user) return;
    
    setIsLoadingConversations(true);
    // Simulate fetching conversations
    setTimeout(() => {
        // Filter conversations based on logged in user's role
        let convos = dummyConversations;
        if (user.role === 'Instructor') {
            convos = dummyConversations.filter(c => c.participantEmails.includes(user.email));
        } else if (user.role === 'Student') {
             convos = dummyConversations.filter(c => c.participantEmails.includes(user.email));
        }
        
        setConversations(convos);
        if (convos.length > 0) {
            handleSelectConversation(convos[0]);
        }
        setIsLoadingConversations(false);
    }, 1000);
  }, [user, searchQuery]);


  const handleSelectConversation = async (conversation: Conversation) => {
    setIsLoadingMessages(true);
    setActiveConversation(conversation);
    // Simulate fetching messages for the selected conversation
    setTimeout(() => {
        setMessages(dummyMessages[conversation.id] || []);
        setIsLoadingMessages(false);
    }, 500);
  }

  const handleSendMessage = async (messageText: string) => {
    if (!activeConversation || !user) return;
    
    const newMessage: Message = {
        id: `msg_${Date.now()}`,
        senderId: user.email,
        text: messageText,
        timestamp: new Date().toISOString()
    };

    setMessages(prev => [...prev, newMessage]);
    setActiveConversation(prev => prev && { ...prev, lastMessage: messageText, lastMessageTimestamp: new Date().toISOString() });
    setConversations(prev => prev.map(c => c.id === activeConversation.id ? {...c, lastMessage: messageText, lastMessageTimestamp: new Date().toISOString() } : c));

    toast({ 
        title: "Message Sent (Simulated)",
        description: "Your message has been sent.",
    });
  };

  return (
    <Card className="flex h-full w-full overflow-hidden rounded-2xl shadow-sm">
      <div className="hidden w-full max-w-xs flex-col border-r bg-background md:flex">
         <ConversationList 
            conversations={conversations}
            isLoading={isLoadingConversations}
            onSelectConversation={handleSelectConversation}
            activeConversation={activeConversation}
            searchQuery={searchQuery}
            setSearchQuery={setSearchQuery}
         />
      </div>
      <div className="flex flex-1 flex-col">
        <ChatHeader conversation={activeConversation} />
        <ChatMessages 
            isLoading={isLoadingMessages} 
            activeConversation={activeConversation}
            messages={messages} 
        />
        <MessageInput 
          disabled={!activeConversation || isLoadingMessages} 
          onSendMessage={handleSendMessage}
        />
      </div>
    </Card>
  )
}
