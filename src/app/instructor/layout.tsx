
import { Footer } from '@/components/layout/footer';
import { InstructorHeader } from '@/components/layout/instructor-header';
import ProtectedRoute from '@/components/layout/protected-route';

export default function InstructorLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <ProtectedRoute allowedRoles={['Instructor']}>
        <div className="flex min-h-screen flex-col">
          <InstructorHeader />
          <main className="flex-1">{children}</main>
          <Footer />
        </div>
    </ProtectedRoute>
  );
}
