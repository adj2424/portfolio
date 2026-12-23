import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import { Cursor } from '@/components/Cursor';
import { Header } from '@/components/Header';
import { Loading } from '@/components/Loading';
import { deviceScript } from '@/device-script';
import { CursorProvider } from '@/providers/CursorProvider';
import { ScrollProvider } from '@/providers/ScrollProvider';
import { TransitionProvider } from '@/providers/TransitionProvider';
import './globals.css';

const inter = Inter({ subsets: ['latin'], axes: ['opsz'], variable: '--font-inter' });

export const metadata: Metadata = {
  metadataBase: new URL('https://www.alanjiang.xyz'),
  title: { default: 'Alan Jiang', template: '%s | Alan Jiang' },
  description: 'Alan Jiang is a software engineer and full stack developer.',
  icons: '/vite.svg'
};

const RootLayout = ({ children }: { children: React.ReactNode }) => (
  // The device script sets an attribute on <html> before React hydrates it.
  <html lang="en" className={inter.variable} suppressHydrationWarning>
    <head>
      <script dangerouslySetInnerHTML={{ __html: deviceScript }} />
    </head>
    <body>
      <CursorProvider>
        <ScrollProvider>
          <div className="font-inter font-[400] bg-dark text-light cursor-default">
            <TransitionProvider>
              <Cursor />
              <Loading />
              <Header />
              <main className="relative isolate z-0 bg-dark">{children}</main>
            </TransitionProvider>
          </div>
        </ScrollProvider>
      </CursorProvider>
    </body>
  </html>
);

export default RootLayout;

