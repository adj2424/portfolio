import { RollingLink } from '@/components/RollingLink';

const sections = [
  { href: '/#about', label: 'ABOUT' },
  { href: '/#works', label: 'WORKS' },
  { href: '/#technologies', label: 'TECHNOLOGIES' },
  { href: '/#contact', label: 'CONTACT' }
];

/** The name, which scrolls to the top, and, on desktop only, the tabs that scroll to each section. */
export const Header = () => (
  <header className="fixed flex w-full justify-center text-md z-[3] mt-[24px] mix-blend-difference">
    <div className="flex w-[92%] justify-center desk:justify-between align-baseline select-none">
      <RollingLink href="/" label="ALAN JIANG" />
      <nav aria-label="Main" className="hidden desk:flex gap-[3rem]">
        {sections.map(({ href, label }) => (
          <RollingLink key={href} href={href} label={label} />
        ))}
      </nav>
    </div>
  </header>
);
