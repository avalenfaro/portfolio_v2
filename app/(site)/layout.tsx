import { Footer } from '@/components/layout/Footer';
import { Rail } from '@/components/layout/Rail';

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="relative z-10 mx-auto min-h-screen max-w-screen-xl px-6 py-12 md:px-12 md:py-16 lg:px-24 lg:py-0">
      <div className="lg:flex lg:justify-between lg:gap-12">
        <Rail />
        <main id="content" className="pt-16 lg:w-7/12 lg:py-24 flex flex-col gap-section">
          {children}
          <Footer />
        </main>
      </div>
    </div>
  );
}
