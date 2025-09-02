
'use client';

import * as React from 'react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Paperclip, Send, Loader2 } from 'lucide-react';
import type { Participant } from '@/types/messages';

interface MessageInputProps {
    disabled: boolean;
    onSendMessage: (message: string) => Promise<void>;
}

export function MessageInput({ disabled, onSendMessage }: MessageInputProps) {
  const [message, setMessage] = React.useState('');
  const [isSending, setIsSending] = React.useState(false);

  const handleSend = async () => {
    if (message.trim() && !isSending) {
      setIsSending(true);
      await onSendMessage(message);
      setMessage('');
      setIsSending(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      handleSend();
    }
  }

  return (
    <div className="border-t p-4">
      <div className="relative">
        <Input 
          placeholder="Type your message..." 
          className="pr-24" 
          disabled={disabled || isSending} 
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          onKeyDown={handleKeyPress}
        />
        <div className="absolute right-2 top-1/2 flex -translate-y-1/2 items-center gap-2">
          <Button variant="ghost" size="icon" disabled={disabled || isSending}>
            <Paperclip className="h-5 w-5" />
          </Button>
          <Button size="icon" disabled={disabled || isSending || !message.trim()} onClick={handleSend}>
            {isSending ? <Loader2 className="h-5 w-5 animate-spin" /> : <Send className="h-5 w-5" />}
          </Button>
        </div>
      </div>
    </div>
  );
}
