
'use client';

import * as React from "react"
import { Card } from "@/components/ui/card"
import { ConversationList } from "./conversation-list"
import { ChatHeader } from "./chat-header"
import { ChatMessages } from "./chat-messages"
import { MessageInput } from "./message-input"
import { useToast } from "@/hooks/use-toast";
import { getConversationsForUser, getMessagesForConversation, sendMessage, createConversation } from "@/lib/firebase/services/conversations";
import type { Conversation, Message, Participant } from "@/types/messages";
import { useAuth } from "@/context/auth-context";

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

    const unsubscribe = getConversationsForUser(user.email, user.role, (newConversations) => {
        setConversations(newConversations);
        if (isLoadingConversations) {
            // If it's the initial load and there's no active conversation, select the first one.
            if (!activeConversation && newConversations.length > 0) {
                 handleSelectConversation(newConversations[0]);
            }
        }
        setIsLoadingConversations(false);
    }, searchQuery);

    return () => unsubscribe(); // Cleanup subscription on unmount
  }, [user, searchQuery]);


  // Listen for messages in the active conversation
  React.useEffect(() => {
    if (!activeConversation) return;

    // A conversation created from a search result might not have an ID yet.
    if (!activeConversation.id) {
        setMessages([]);
        setIsLoadingMessages(false);
        return;
    }

    const unsubscribe = getMessagesForConversation(activeConversation.id, (newMessages) => {
        setMessages(newMessages);
        setIsLoadingMessages(false);
    });

    return () => unsubscribe(); // Cleanup subscription on unmount

  }, [activeConversation]);


  const handleSelectConversation = async (conversation: Conversation) => {
    if (conversation.id) {
        setIsLoadingMessages(true);
        setMessages([]); // Clear old messages immediately
        setActiveConversation(conversation);
    } else {
        // This is a "potential" conversation from search results.
        // We don't have an ID yet. We set it as active, but won't fetch messages.
        // A message will be created when the user sends the first message.
        setActiveConversation(conversation);
        setMessages([]);
        setIsLoadingMessages(false);
    }
  }

  const handleSendMessage = async (messageText: string) => {
    if (!activeConversation || !user) return;
    
    let conversationId = activeConversation.id;

    try {
        // If the conversation has no ID, it's a new one that needs to be created.
        if (!conversationId) {
             const newConversationId = await createConversation(activeConversation.participants);
             if (!newConversationId) {
                throw new Error("Could not create new conversation.");
             }
             conversationId = newConversationId;
             // Set the new ID on the active conversation to enable message listening
             setActiveConversation(prev => prev ? { ...prev, id: newConversationId } : null);
        }
        
        await sendMessage(conversationId, user.email, messageText, activeConversation.participants);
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
