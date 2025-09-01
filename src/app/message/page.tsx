import { Header } from '@/components/layout/header';
import { ConversationList } from '@/components/message/conversation-list';
import { ChatWindow } from '@/components/message/chat-window';

export default function MessagePage() {
  return (
    <div className="flex min-h-screen w-full flex-col bg-muted/40">
      <Header />
      <main className="flex flex-1 flex-col gap-4 p-4 md:gap-8 md:p-8">
        <div className="mx-auto grid h-[calc(100vh-120px)] flex-1 grid-cols-1 w-full max-w-screen-xl">
           <ChatWindow />
        </div>
      </main>
    </div>
  );
}
