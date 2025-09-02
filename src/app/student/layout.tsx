
import { Footer } from '@/components/layout/footer';
import ProtectedRoute from '@/components/layout/protected-route';

export default function StudentLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <ProtectedRoute allowedRoles={['Student']}>
        <div className="flex min-h-screen flex-col">
          <main className="flex flex-1 flex-col">{children}</main>
          <Footer />
        </div>
    </ProtectedRoute>
  );
}
