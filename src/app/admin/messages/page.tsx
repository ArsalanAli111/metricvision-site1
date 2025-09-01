import { ChatWindow } from '@/components/message/chat-window';

export default function AdminMessagesPage() {
  return (
    <div className="flex-1 bg-muted/40">
      <main className="p-4 sm:px-6 md:p-8">
        <div className="mx-auto w-full max-w-screen-xl">
            <div className="mb-8">
                <h1 className="text-3xl font-bold tracking-tight">Messages & Support</h1>
                <p className="text-lg text-muted-foreground">Respond to user queries and messages.</p>
            </div>
            <div className="h-full max-h-[calc(100vh-14rem)]">
            <ChatWindow />
            </div>
        </div>
      </main>
    </div>
  );
}
