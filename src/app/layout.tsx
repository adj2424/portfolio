import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import { Cursor } from '@/components/Cursor';
// import { Loading } from '@/components/Loading';
import { Name } from '@/components/Name';
import { RollingLink } from '@/components/RollingLink';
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

const sections = [
  { href: '/#about', label: 'ABOUT' },
  { href: '/#works', label: 'WORKS' },
  { href: '/#technologies', label: 'TECHNOLOGIES' },
  { href: '/#contact', label: 'CONTACT' }
];

/** What the unblended copy shows of one link: the red parts of the label, then the whole label in red. */
const RedRows = ({ group, label }: { group: string; label: React.ReactNode }) => (
  <div className="h-[calc(var(--text-md)*1.5)] overflow-hidden">
    <div data-roll data-roll-group={group} className="flex flex-col">
      <div className="invisible [&>span]:visible">{label}</div>
      <div className="text-accent">{label}</div>
    </div>
  </div>
);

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
              {/* <Loading /> */}
              {/* The name, which scrolls to the top, and, on desktop only, the tabs that scroll to each section.
                  The header's blend mode would turn red into blue over light sections, so the header only leaves room for
                  the red underscore and hover text. An unblended copy of the row on top shows them, rolling along with the links. */}
              <header className="fixed flex w-full justify-center text-md z-[3] mt-[24px] mix-blend-difference">
                <div className="flex w-[92%] justify-center desk:justify-between align-baseline select-none">
                  <RollingLink
                    href="/"
                    rollGroup="name"
                    label={
                      <span className="[&>span]:invisible">
                        <Name />
                      </span>
                    }
                  />
                  <nav aria-label="Main" className="hidden desk:flex gap-[3rem]">
                    {sections.map(({ href, label }) => (
                      <RollingLink key={href} href={href} label={label} rollGroup={label} />
                    ))}
                  </nav>
                </div>
              </header>
              <div aria-hidden className="fixed flex w-full justify-center text-md z-[3] mt-[24px] pointer-events-none">
                <div className="flex w-[92%] justify-center desk:justify-between select-none">
                  <RedRows group="name" label={<Name />} />
                  <div className="hidden desk:flex gap-[3rem]">
                    {sections.map(({ href, label }) => (
                      <RedRows key={href} group={label} label={label} />
                    ))}
                  </div>
                </div>
              </div>
              <main className="relative isolate z-0 bg-dark">{children}</main>
            </TransitionProvider>
          </div>
        </ScrollProvider>
      </CursorProvider>
    </body>
  </html>
);

export default RootLayout;

