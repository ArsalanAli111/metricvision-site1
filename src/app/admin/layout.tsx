import { AdminSidebar } from '@/components/admin/layout/sidebar';
import { SidebarProvider } from '@/components/ui/sidebar';

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <SidebarProvider>
      <div className="flex min-h-screen">
        <div className="hidden md:block">
            <AdminSidebar />
        </div>
        <main className="flex-1">{children}</main>
      </div>
    </SidebarProvider>
  );
}
