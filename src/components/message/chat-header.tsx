
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { MoreVertical } from 'lucide-react';
import { Skeleton } from '../ui/skeleton';

export function ChatHeader({ conversation }: { conversation: any }) {
    if (!conversation) {
        return (
            <div className="flex items-center gap-4 border-b p-4">
                <Skeleton className="h-10 w-10 rounded-full" />
                <div className="flex-1 space-y-1">
                    <Skeleton className="h-5 w-32" />
                    <Skeleton className="h-3 w-16" />
                </div>
            </div>
        )
    }

    return (
        <div className="flex items-center gap-4 border-b p-4">
            <Avatar>
                <AvatarImage src={conversation.avatar} alt={conversation.name} />
                <AvatarFallback>{conversation.name.charAt(0)}</AvatarFallback>
            </Avatar>
            <div className="flex-1">
                <p className="font-bold">{conversation.name}</p>
                <div className="flex items-center gap-1.5">
                    <span className="h-2.5 w-2.5 rounded-full bg-green-500"></span>
                    <span className="text-xs text-muted-foreground">Online</span>
                </div>
            </div>
            <Button variant="ghost" size="icon">
                <MoreVertical className="h-5 w-5" />
            </Button>
        </div>
    )
}
