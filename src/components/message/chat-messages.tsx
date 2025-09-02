
'use client';

import { ScrollArea } from "@/components/ui/scroll-area"
import { Skeleton } from "../ui/skeleton";
import type { Conversation, Message } from "@/types/messages";
import { useAuth } from "@/context/auth-context";

export function ChatMessages({ isLoading, activeConversation, messages }: { isLoading: boolean, activeConversation: Conversation | null, messages: Message[] }) {
    const { user } = useAuth();
    
    if (isLoading) {
        return (
             <div className="flex flex-1 flex-col gap-4 p-4">
                <Skeleton className="h-16 w-2/3" />
                <Skeleton className="h-16 w-1/2 self-end" />
                <Skeleton className="h-24 w-3/4" />
                <Skeleton className="h-16 w-2/3 self-end" />
             </div>
        )
    }

    if (!activeConversation) {
        return (
            <div className="flex h-full flex-1 items-center justify-center">
                <p className="text-muted-foreground">Select a conversation to start chatting.</p>
            </div>
        )
    }
    
    if (messages.length === 0) {
        return (
             <div className="flex h-full flex-1 items-center justify-center">
                <p className="text-muted-foreground">No messages yet. Start the conversation!</p>
            </div>
        )
    }

    return (
        <ScrollArea className="flex-1 p-4">
            <div className="flex flex-col gap-4">
                {messages.map((message) => (
                    <div key={message.id} className={`flex items-end gap-2 ${message.senderId === user?.email ? 'justify-end' : ''}`}>
                        <div className={`max-w-xs rounded-2xl p-3 text-sm lg:max-w-md ${message.senderId === user?.email ? 'rounded-br-none bg-primary text-primary-foreground' : 'rounded-bl-none bg-muted'}`}>
                            <p>{message.text}</p>
                            <p className={`mt-1 text-xs ${message.senderId === user?.email ? 'text-primary-foreground/70' : 'text-muted-foreground'}`}>{new Date(message.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</p>
                        </div>
                    </div>
                ))}
            </div>
        </ScrollArea>
    )
}
