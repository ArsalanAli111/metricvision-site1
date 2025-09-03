
import ProtectedRoute from '@/components/layout/protected-route';
import { MainHeader } from '@/components/layout/main-header';

export default function StudentLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <ProtectedRoute allowedRoles={['Student']}>
      <MainHeader />
      <main className="flex flex-1 flex-col">{children}</main>
    </ProtectedRoute>
  );
}
