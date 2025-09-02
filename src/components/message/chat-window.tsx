
'use client';

import * as React from "react"
import { Card } from "@/components/ui/card"
import { ConversationList } from "./conversation-list"
import { ChatHeader } from "./chat-header"
import { ChatMessages } from "./chat-messages"
import { MessageInput } from "./message-input"
import { useToast } from "@/hooks/use-toast";
import { getConversationsForUser, getMessagesForConversation, sendMessage } from "@/lib/firebase/services/conversations";
import type { Conversation, Message } from "@/types/messages";
import { useAuth } from "@/context/auth-context";

export function ChatWindow() {
  const [conversations, setConversations] = React.useState<Conversation[]>([]);
  const [activeConversation, setActiveConversation] = React.useState<Conversation | null>(null);
  const [messages, setMessages] = React.useState<Message[]>([]);
  const [isLoadingConversations, setIsLoadingConversations] = React.useState(true);
  const [isLoadingMessages, setIsLoadingMessages] = React.useState(false);
  const { toast } = useToast();
  const { user } = useAuth();

  // Fetch initial conversations
  React.useEffect(() => {
    if (!user) return;

    const unsubscribe = getConversationsForUser(user.email, (newConversations) => {
        setConversations(newConversations);
        if (isLoadingConversations) {
            // If it's the initial load and there's no active conversation, select the first one.
            if (!activeConversation && newConversations.length > 0) {
                 handleSelectConversation(newConversations[0]);
            }
            setIsLoadingConversations(false);
        }
    });

    return () => unsubscribe(); // Cleanup subscription on unmount
  }, [user, isLoadingConversations, activeConversation]);


  // Listen for messages in the active conversation
  React.useEffect(() => {
    if (!activeConversation) return;

    const unsubscribe = getMessagesForConversation(activeConversation.id, (newMessages) => {
        setMessages(newMessages);
        setIsLoadingMessages(false);
    });

    return () => unsubscribe(); // Cleanup subscription on unmount

  }, [activeConversation]);


  const handleSelectConversation = (conversation: Conversation) => {
    setIsLoadingMessages(true);
    setMessages([]); // Clear old messages immediately
    setActiveConversation(conversation);
  }

  const handleSendMessage = async (messageText: string) => {
    if (!activeConversation || !user) return;
    
    try {
        await sendMessage(activeConversation.id, user.email, messageText);
        // The message will appear automatically due to the real-time listener.
    } catch (error) {
        console.error("Error sending message:", error);
        toast({ 
            title: "Error Sending Message",
            description: "Could not send your message. Please try again.",
            variant: "destructive"
        });
    }
  };

  return (
    <Card className="flex h-full w-full overflow-hidden rounded-2xl shadow-sm">
      <div className="hidden w-full max-w-xs flex-col border-r bg-background md:flex">
         <ConversationList 
            conversations={conversations}
            isLoading={isLoadingConversations}
            onSelectConversation={handleSelectConversation}
            activeConversation={activeConversation}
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
