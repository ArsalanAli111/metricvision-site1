
import { InstructorHeader } from '@/components/instructor/layout/header';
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
        </div>
    </ProtectedRoute>
  );
}
