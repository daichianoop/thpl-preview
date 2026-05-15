import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import ScrollToTop from '@/components/ScrollToTop';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'Triphan Healthcare | Advanced Nanomedicine',
  description: 'Deep-tech biotech startup operating out of IIT BHU, Varanasi.',
};

export default function RootLayout({
                                     children,
                                   }: {
  children: React.ReactNode;
}) {
  return (
      <html lang="en" className={"scroll-smooth"}>
      <body className={inter.className}>
      <Header />
      <main className="min-h-screen mt-20 scroll-smooth">{children}</main>
      <Footer />
      <ScrollToTop />
      </body>
      </html>
  );
}