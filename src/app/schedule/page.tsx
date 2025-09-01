import { Header } from '@/components/layout/header';

export default function SchedulePage() {
  return (
    <div className="flex min-h-screen w-full flex-col">
      <Header />
      <main className="flex flex-1 flex-col gap-4 p-4 md:gap-8 md:p-8">
        <h1 className="text-2xl font-bold">Schedule</h1>
        <p>This is the schedule page. Content will be added here soon.</p>
      </main>
    </div>
  );
}
