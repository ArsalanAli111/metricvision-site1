
'use client';

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { useEffect } from 'react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { format } from 'date-fns';

const replySchema = z.object({
  replyMessage: z.string().min(1, { message: 'Reply message cannot be empty' }),
});

export type TicketValues = z.infer<typeof replySchema>;

interface TicketDialogProps {
    isOpen: boolean;
    onOpenChange: (isOpen: boolean) => void;
    onSave: (data: TicketValues) => void;
    ticket: {
        id: string;
        user: { name: string; email: string; avatar: string; };
        subject: string;
        message: string;
        status: string;
        createdAt: string;
    } | null;
}

export function TicketDialog({ isOpen, onOpenChange, onSave, ticket }: TicketDialogProps) {
    const { register, handleSubmit, reset } = useForm<TicketValues>({
        resolver: zodResolver(replySchema),
    });

    useEffect(() => {
        if (isOpen) {
            reset({ replyMessage: '' });
        }
    }, [ticket, reset, isOpen]);

    if (!ticket) return null;

    const dialogTitle = `Ticket: ${ticket.subject}`;

    return (
        <Dialog open={isOpen} onOpenChange={onOpenChange}>
            <DialogContent className="sm:max-w-[600px]">
                <form onSubmit={handleSubmit(onSave)}>
                    <DialogHeader>
                        <DialogTitle>{dialogTitle}</DialogTitle>
                        <DialogDescription>
                            Review the user's message and send a reply.
                        </DialogDescription>
                    </DialogHeader>
                    <div className="grid max-h-[70vh] gap-6 overflow-y-auto py-4 pr-6">
                        <div className="flex items-center gap-4 rounded-lg border bg-muted/50 p-4">
                            <Avatar className='h-12 w-12'>
                                <AvatarImage src={ticket.user.avatar} alt={ticket.user.name} />
                                <AvatarFallback>{ticket.user.name.charAt(0)}</AvatarFallback>
                            </Avatar>
                            <div>
                                <p className="font-semibold">{ticket.user.name}</p>
                                <p className="text-sm text-muted-foreground">{ticket.user.email}</p>
                                <p className="text-xs text-muted-foreground">
                                    Submitted on {format(new Date(ticket.createdAt), 'PPP p')}
                                </p>
                            </div>
                        </div>

                        <div className='space-y-4'>
                            <h3 className="font-semibold">User's Message</h3>
                            <div className="rounded-md border bg-background p-4 text-sm">
                                {ticket.message}
                            </div>
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="replyMessage">Your Reply</Label>
                            <Textarea 
                                id="replyMessage" 
                                {...register('replyMessage')} 
                                className="min-h-32"
                                placeholder="Type your response here..."
                            />
                        </div>
                    </div>
                    <DialogFooter className="pt-4">
                        <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>Cancel</Button>
                        <Button type="submit">Send Reply & Mark as Replied</Button>
                    </DialogFooter>
                </form>
            </DialogContent>
        </Dialog>
    );
}
