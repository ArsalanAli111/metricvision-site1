
'use client';

import * as React from "react"
import { Card } from "@/components/ui/card"
import { ConversationList, Conversation } from "./conversation-list"
import { ChatHeader } from "./chat-header"
import { ChatMessages } from "./chat-messages"
import { MessageInput } from "./message-input"
import { useToast } from "@/hooks/use-toast";

export function ChatWindow() {
  const [conversations, setConversations] = React.useState<Conversation[]>([]);
  const [activeConversation, setActiveConversation] = React.useState<Conversation | null>(null);
  const [isLoadingConversations, setIsLoadingConversations] = React.useState(true);
  const [isLoadingMessages, setIsLoadingMessages] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);
  const { toast } = useToast();

  React.useEffect(() => {
    // Simulate fetching conversations
    setTimeout(() => {
      const mockConversations = [
          { name: 'Maria Garcia', avatar: 'https://picsum.photos/id/1027/100/100', lastMessage: 'Perfect. Just send me a message anytime.', time: '10:04 AM', unread: 0 },
          { name: 'Jean Dupont', avatar: 'https://picsum.photos/id/1005/100/100', lastMessage: 'Let\'s reschedule for Friday.', time: 'Yesterday', unread: 2 },
          { name: 'Klaus Mueller', avatar: 'https://picsum.photos/id/1011/100/100', lastMessage: 'Did you finish the assignment?', time: '2 days ago', unread: 0 },
      ];
      setConversations(mockConversations);
      if (mockConversations.length > 0) {
        // Automatically select the first conversation
        handleSelectConversation(mockConversations[0]);
      }
      setIsLoadingConversations(false);
    }, 1000);
  }, []);

  const handleSelectConversation = (conversation: Conversation) => {
    setIsLoadingMessages(true);
    setActiveConversation(conversation);
    // Simulate fetching messages for the selected conversation
    setTimeout(() => {
        setIsLoadingMessages(false);
    }, 500);
  }

  const handleSendMessage = (message: string) => {
    if (!activeConversation) return;
    
    console.log(`Sending message to ${activeConversation.name}: ${message}`);
    // Here you would call your API to send the message
    // e.g., sendMessage(activeConversation.id, message);
    toast({ title: "Message Sent!", description: "Your message has been sent successfully." });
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
        <ChatMessages isLoading={isLoadingMessages} activeConversation={activeConversation} />
        <MessageInput 
          disabled={!activeConversation || isLoadingMessages} 
          onSendMessage={handleSendMessage}
        />
      </div>
    </Card>
  )
}
