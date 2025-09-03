
import ProtectedRoute from '@/components/layout/protected-route';
import { MainHeader } from '@/components/layout/main-header';
import { InstructorFooter } from '@/components/layout/instructor-footer';

export default function InstructorLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <ProtectedRoute allowedRoles={['Instructor']}>
        <div className="flex flex-col min-h-screen">
            <MainHeader />
            <main className="flex-1">{children}</main>
            <InstructorFooter />
        </div>
    </ProtectedRoute>
  );
}
