
import { Footer } from '@/components/layout/footer';
import ProtectedRoute from '@/components/layout/protected-route';

export default function InstructorLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <ProtectedRoute allowedRoles={['Instructor']}>
        <div className="flex min-h-screen flex-col">
          <main className="flex-1">{children}</main>
          <Footer />
        </div>
    </ProtectedRoute>
  );
}
