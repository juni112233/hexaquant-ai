import './globals.css';
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'HexaQuant AI — Automations & analytics that give your time back',
  description: 'Pre-built AI automations and clear analytics for small teams. Less busywork, more outcomes.',
  openGraph: {
    title: 'HexaQuant AI — Automations & analytics that give your time back',
    description: 'Pre-built AI automations and clear analytics for small teams. Less busywork, more outcomes.',
    type: 'website',
  }
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <Navigation />
        <main>
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}