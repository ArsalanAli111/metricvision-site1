import { InstructorHeader } from '@/components/instructor/layout/header';

export default function InstructorLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen flex-col">
      <InstructorHeader />
      <main className="flex-1">{children}</main>
    </div>
  );
}
