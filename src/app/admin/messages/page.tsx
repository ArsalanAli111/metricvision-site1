
'use client';

import * as React from 'react';
import { ChatWindow } from '@/components/message/chat-window';

export default function AdminMessagesPage() {
  return (
    <div className="flex flex-1 flex-col bg-muted/40">
      <main className="flex flex-1 flex-col p-4 sm:px-6 md:p-8">
        <div className="mx-auto flex h-full w-full max-w-screen-xl flex-1 flex-col">
            <div className="mb-8">
              <h1 className="text-3xl font-bold tracking-tight">Messages</h1>
              <p className="text-lg text-muted-foreground">Chat directly with users and instructors.</p>
            </div>
            <div className="flex-1 overflow-hidden">
              <ChatWindow />
            </div>
        </div>
      </main>
    </div>
  );
}
