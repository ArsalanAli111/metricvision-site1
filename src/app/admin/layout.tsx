
import ProtectedRoute from '@/components/layout/protected-route';
import { MainHeader } from '@/components/layout/main-header';

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <ProtectedRoute allowedRoles={['Admin']}>
        <MainHeader />
        <main className="flex-1">{children}</main>
    </ProtectedRoute>
  );
}
