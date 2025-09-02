
import { AdminHeader } from '@/components/layout/admin-header';
import ProtectedRoute from '@/components/layout/protected-route';
import { Footer } from '@/components/layout/footer';

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <ProtectedRoute allowedRoles={['Admin']}>
        <div className="flex min-h-screen flex-col">
          <AdminHeader />
          <main className="flex flex-1 flex-col">{children}</main>
          <Footer />
        </div>
    </ProtectedRoute>
  );
}
