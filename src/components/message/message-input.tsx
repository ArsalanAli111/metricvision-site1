
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Paperclip, Send } from 'lucide-react';

export function MessageInput({ disabled }: { disabled: boolean }) {
  return (
    <div className="border-t p-4">
      <div className="relative">
        <Input placeholder="Type your message..." className="pr-24" disabled={disabled} />
        <div className="absolute right-2 top-1/2 flex -translate-y-1/2 items-center gap-2">
          <Button variant="ghost" size="icon" disabled={disabled}>
            <Paperclip className="h-5 w-5" />
          </Button>
          <Button size="icon" disabled={disabled}>
            <Send className="h-5 w-5" />
          </Button>
        </div>
      </div>
    </div>
  );
}
