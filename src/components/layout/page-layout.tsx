
import { Footer } from '@/components/layout/footer';
import { MainHeader } from '@/components/layout/main-header';

export default function PageLayout({ children }: { children: React.ReactNode }) {
    return (
        <>
            <MainHeader />
            <div className="flex-1">{children}</div>
            <Footer />
        </>
    );
}
