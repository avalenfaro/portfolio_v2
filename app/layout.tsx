import type { Metadata } from 'next';
import { Inter, JetBrains_Mono } from 'next/font/google';
import { Spotlight } from '@/components/ui/Spotlight';
import { site } from '@/config/site';
import './globals.css';
import { ChatWidget } from '@/components/ui/chat/ChatWidget';
import { Analytics } from "@vercel/analytics/next"

const inter = Inter({ subsets: ['latin'], variable: '--font-inter', display: 'swap' });
const mono = JetBrains_Mono({ subsets: ['latin'], variable: '--font-mono', display: 'swap' });

export const metadata: Metadata = {
  title: { default: site.title, template: `%s — ${site.name}` },
  description: site.description,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`dark scroll-smooth ${inter.variable} ${mono.variable}`}>
      <body className="bg-surface text-on-surface font-body antialiased selection:bg-primary-container selection:text-primary">
        <Spotlight />
        {children}
        <ChatWidget locale='es' />
        <Analytics />
      </body>
    </html>
  );
}
