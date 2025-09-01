import { Card } from "@/components/ui/card"
import { ConversationList } from "./conversation-list"
import { ChatHeader } from "./chat-header"
import { ChatMessages } from "./chat-messages"
import { MessageInput } from "./message-input"

export function ChatWindow() {
  return (
    <Card className="flex h-full w-full overflow-hidden rounded-2xl shadow-sm">
      <div className="hidden w-full max-w-xs flex-col border-r bg-background md:flex">
         <ConversationList />
      </div>
      <div className="flex flex-1 flex-col">
        <ChatHeader />
        <ChatMessages />
        <MessageInput />
      </div>
    </Card>
  )
}
