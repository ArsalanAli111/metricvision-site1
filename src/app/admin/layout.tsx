
import { Header } from '@/components/layout/header';
import { AdminHeader } from '@/components/admin/layout/header';
import ProtectedRoute from '@/components/layout/protected-route';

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
        </div>
    </ProtectedRoute>
  );
}
