import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { MoreVertical } from 'lucide-react';

export function ChatHeader() {
    return (
        <div className="flex items-center gap-4 border-b p-4">
            <Avatar>
                <AvatarImage src="https://picsum.photos/id/1027/100/100" alt="Maria Garcia" />
                <AvatarFallback>MG</AvatarFallback>
            </Avatar>
            <div className="flex-1">
                <p className="font-bold">Maria Garcia</p>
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
