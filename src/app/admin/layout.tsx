
import { Footer } from '@/components/layout/footer';
import ProtectedRoute from '@/components/layout/protected-route';

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <ProtectedRoute allowedRoles={['Admin']}>
        <div className="flex min-h-screen flex-col">
          <main className="flex flex-1 flex-col">{children}</main>
          <Footer />
        </div>
    </ProtectedRoute>
  );
}
