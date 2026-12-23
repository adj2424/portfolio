'use client';

import { usePathname } from 'next/navigation';
import { RollingLink } from '@/components/RollingLink';
import { useLenis } from '@/providers/ScrollProvider';

const pages = [
  { href: '/about', label: 'ABOUT' },
  { href: '/works', label: 'WORKS' },
  { href: '/technologies', label: 'TECHNOLOGIES' },
  { href: '/contact', label: 'CONTACT' }
];

const easeInOutCubic = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

/** The name and, on desktop only, the page links. Mobile deliberately has no way into the other pages. */
export const Header = () => {
  const lenis = useLenis();
  const pathname = usePathname();

  const scrollToTop = () => {
    lenis?.scrollTo(0, { duration: 4 * Math.sqrt(lenis.scroll / lenis.limit), easing: easeInOutCubic });
  };

  return (
    <header className="fixed flex w-full justify-center text-md z-[3] mt-[24px] mix-blend-difference">
      <div className="flex w-[92%] justify-center desk:justify-between align-baseline select-none">
        <RollingLink href="/" label="ALAN JIANG" onClick={pathname === '/' ? scrollToTop : undefined} />
        <nav aria-label="Main" className="hidden desk:flex gap-[3rem]">
          {pages.map(({ href, label }) => (
            <RollingLink key={href} href={href} label={label} isCurrent={pathname.startsWith(href)} />
          ))}
        </nav>
      </div>
    </header>
  );
};
