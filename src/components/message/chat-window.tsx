
'use client';

import * as React from "react"
import { Card } from "@/components/ui/card"
import { ConversationList } from "./conversation-list"
import { ChatHeader } from "./chat-header"
import { ChatMessages } from "./chat-messages"
import { MessageInput } from "./message-input"

export function ChatWindow() {
  const [activeConversation, setActiveConversation] = React.useState<any>(null);
  const [isLoadingMessages, setIsLoadingMessages] = React.useState(false);

  const handleSelectConversation = (conversation: any) => {
    setIsLoadingMessages(true);
    setActiveConversation(conversation);
    // Simulate fetching messages
    setTimeout(() => {
        setIsLoadingMessages(false);
    }, 500);
  }

  return (
    <Card className="flex h-full w-full overflow-hidden rounded-2xl shadow-sm">
      <div className="hidden w-full max-w-xs flex-col border-r bg-background md:flex">
         <ConversationList 
            onSelectConversation={handleSelectConversation}
            activeConversation={activeConversation}
         />
      </div>
      <div className="flex flex-1 flex-col">
        <ChatHeader conversation={activeConversation} />
        <ChatMessages isLoading={isLoadingMessages} activeConversation={activeConversation} />
        <MessageInput disabled={!activeConversation || isLoadingMessages} />
      </div>
    </Card>
  )
}
