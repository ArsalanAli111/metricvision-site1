'use client'

import { useState } from 'react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Search } from 'lucide-react';
import { cn } from '@/lib/utils';

const conversations = [
  {
    name: 'Maria Garcia',
    avatar: 'https://picsum.photos/id/1027/100/100',
    lastMessage: 'Perfect. Just send me a message anytime.',
    time: '10:04 AM',
    unread: 0,
  },
  {
    name: 'Jean Dupont',
    avatar: 'https://picsum.photos/id/1005/100/100',
    lastMessage: 'Let\'s reschedule for Friday.',
    time: 'Yesterday',
    unread: 2,
  },
  {
    name: 'Klaus Mueller',
    avatar: 'https://picsum.photos/id/1011/100/100',
    lastMessage: 'Did you finish the assignment?',
    time: '2 days ago',
    unread: 0,
  },
  {
    name: 'Giulia Rossi',
    avatar: 'https://picsum.photos/id/1025/100/100',
    lastMessage: 'Can you send me the notes?',
    time: 'Oct 18',
    unread: 0,
  },
    {
    name: 'Yuki Tanaka',
    avatar: 'https://picsum.photos/id/1035/100/100',
    lastMessage: 'See you in the group session!',
    time: 'Oct 15',
    unread: 0,
  },
];

export function ConversationList() {
    const [activeConversation, setActiveConversation] = useState(conversations[0].name);

  return (
    <div className="flex w-full max-w-xs flex-col border-r bg-background">
      <CardHeader className="p-4">
        <CardTitle className="text-2xl">Messages</CardTitle>
        <div className="relative mt-2">
            <Input placeholder="Search conversations..." className="pl-10" />
            <Search className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" />
        </div>
      </CardHeader>
      <ScrollArea className="flex-1">
        <CardContent className="p-2">
            {conversations.map((convo) => (
                <button 
                    key={convo.name} 
                    onClick={() => setActiveConversation(convo.name)}
                    className={cn(
                        "flex w-full items-center gap-4 rounded-lg p-3 text-left transition-colors hover:bg-muted",
                        activeConversation === convo.name && "bg-primary/10 text-primary"
                    )}
                >
                    <Avatar>
                        <AvatarImage src={convo.avatar} alt={convo.name} />
                        <AvatarFallback>{convo.name.charAt(0)}</AvatarFallback>
                    </Avatar>
                    <div className="flex-1 overflow-hidden">
                        <p className={cn("font-semibold", activeConversation === convo.name && "text-primary")}>{convo.name}</p>
                        <p className="truncate text-sm text-muted-foreground">{convo.lastMessage}</p>
                    </div>
                    <div className="text-right">
                        <p className="text-xs text-muted-foreground">{convo.time}</p>
                        {convo.unread > 0 && (
                            <div className="mt-1 flex items-center justify-center rounded-full bg-primary px-2 py-0.5 text-xs text-primary-foreground">
                                {convo.unread}
                            </div>
                        )}
                    </div>
                </button>
            ))}
        </CardContent>
      </ScrollArea>
    </div>
  );
}
