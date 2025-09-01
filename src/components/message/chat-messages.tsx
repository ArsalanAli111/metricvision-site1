
import { ScrollArea } from "@/components/ui/scroll-area"
import { Skeleton } from "../ui/skeleton";
import type { Conversation } from "./conversation-list";

const messages = [
    { from: 'other', text: 'Hey! How are you doing with the Spanish lessons?', time: '10:00 AM' },
    { from: 'me', text: '¡Hola! I\'m doing great. The new module on subjunctive mood is challenging but fun.', time: '10:01 AM' },
    { from: 'other', text: 'That\'s awesome to hear! The subjunctive is tricky but very important. Let me know if you need any help.', time: '10:02 AM' },
    { from: 'me', text: 'Thanks, I appreciate that! I might have a few questions later this week.', time: '10:03 AM' },
    { from: 'other', text: 'Perfect. Just send me a message anytime. Keep up the great work!', time: '10:04 AM' },
    { from: 'me', text: 'Will do. ¡Gracias!', time: '10:05 AM' },
    // Add more messages to test scrolling
    { from: 'other', text: 'By the way, did you see the new VR practice room feature?', time: '10:06 AM' },
    { from: 'me', text: 'Oh, not yet! I\'ll check it out. Sounds cool.', time: '10:07 AM'},
    { from: 'other', text: 'You should! It\'s a game-changer for conversation practice.', time: '10:08 AM' },
    { from: 'me', text: 'Awesome, I definitely will. Thanks for the heads-up!', time: '10:09 AM' },
];


export function ChatMessages({ isLoading, activeConversation }: { isLoading: boolean, activeConversation: Conversation | null }) {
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

    return (
        <ScrollArea className="flex-1 p-4">
            <div className="flex flex-col gap-4">
                {messages.map((message, index) => (
                    <div key={index} className={`flex items-end gap-2 ${message.from === 'me' ? 'justify-end' : ''}`}>
                        <div className={`max-w-xs rounded-2xl p-3 text-sm lg:max-w-md ${message.from === 'me' ? 'rounded-br-none bg-primary text-primary-foreground' : 'rounded-bl-none bg-muted'}`}>
                            <p>{message.text}</p>
                            <p className={`mt-1 text-xs ${message.from === 'me' ? 'text-primary-foreground/70' : 'text-muted-foreground'}`}>{message.time}</p>
                        </div>
                    </div>
                ))}
            </div>
        </ScrollArea>
    )
}
