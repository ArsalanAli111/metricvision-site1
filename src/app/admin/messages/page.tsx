import { AdminHeader } from '@/components/admin/layout/header';
import { ChatWindow } from '@/components/message/chat-window';

export default function AdminMessagesPage() {
  return (
    <div className="flex h-screen flex-col bg-muted/40">
      <AdminHeader title="Messages & Support" />
      <main className="flex-1 overflow-hidden p-4 sm:px-6 md:p-8">
        <div className="h-full max-h-[calc(100vh-10rem)]">
          <ChatWindow />
        </div>
      </main>
    </div>
  );
}
