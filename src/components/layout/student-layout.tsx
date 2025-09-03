
import ProtectedRoute from '@/components/layout/protected-route';
import { MainHeader } from '@/components/layout/main-header';
import { StudentFooter } from '@/components/layout/student-footer';

export default function StudentLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <ProtectedRoute allowedRoles={['Student']}>
       <div className="flex flex-col min-h-screen">
        <MainHeader />
        <main className="flex-1">{children}</main>
        <StudentFooter />
       </div>
    </ProtectedRoute>
  );
}
