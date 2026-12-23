'use client';

import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { RollingLink } from '@/components/RollingLink';
import { TransitionLink } from '@/components/TransitionLink';
import { gsap, useGSAP } from '@/gsap-setup';
import { useLenis } from '@/providers/ScrollProvider';
import { prefersReducedMotion, rowNumber } from '@/utils';

const pages = [
  { href: '/about', label: 'ABOUT' },
  { href: '/works', label: 'WORKS' },
  { href: '/technologies', label: 'TECHNOLOGIES' },
  { href: '/contact', label: 'CONTACT' }
];

const CLOSED_CLIP = 'polygon(0% 0%, 100% 0%, 100% 0%, 0% 0%)';
const OPEN_CLIP = 'polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)';

interface MobileMenuProps {
  isOpen: boolean;
  pathname: string;
  onClose: () => void;
  toggleRef: React.RefObject<HTMLButtonElement | null>;
}

/** Full-screen menu for narrow screens. The header, and with it the close button, stays on top. */
const MobileMenu = ({ isOpen, pathname, onClose, toggleRef }: MobileMenuProps) => {
  const menuRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const duration = prefersReducedMotion() ? 0 : 0.6;
      gsap.to(menuRef.current, { clipPath: isOpen ? OPEN_CLIP : CLOSED_CLIP, duration, ease: 'power3.inOut' });
      if (isOpen) {
        gsap.fromTo('.menu-label', { yPercent: 100 }, { yPercent: 0, duration, stagger: 0.06, delay: duration / 3 });
      }
    },
    { dependencies: [isOpen], scope: menuRef }
  );

  // Keep focus on the toggle and the menu links while the menu covers the page.
  useEffect(() => {
    const menu = menuRef.current;
    const toggle = toggleRef.current;
    if (!isOpen || !menu || !toggle) return;

    const focusable = [toggle, ...menu.querySelectorAll('a')];
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
        toggle.focus();
      }
      if (e.key !== 'Tab') return;
      e.preventDefault();
      const current = focusable.indexOf(document.activeElement as HTMLButtonElement | HTMLAnchorElement);
      const next = current + (e.shiftKey ? -1 : 1);
      focusable.at(next % focusable.length)?.focus();
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose, toggleRef]);

  return (
    <nav
      ref={menuRef}
      id="mobile-menu"
      aria-label="Menu"
      inert={!isOpen}
      style={{ clipPath: CLOSED_CLIP }}
      className="fixed inset-0 z-[3] flex touch-none flex-col justify-center gap-[2rem] bg-light px-[4%] text-dark desk:hidden"
    >
      {pages.map(({ href, label }, i) => (
        <TransitionLink
          key={href}
          href={href}
          aria-current={pathname === href ? 'page' : undefined}
          className="flex items-start gap-[1rem] overflow-hidden aria-[current=page]:text-accent"
          onClick={() => {
            if (pathname === href) onClose();
          }}
        >
          <span className="text-sm w-[2.5rem] pt-[1vw]">{rowNumber(i)}</span>
          <span className="menu-label text-[10.5vw] leading-[1.1]">{label}</span>
        </TransitionLink>
      ))}
    </nav>
  );
};

const easeInOutCubic = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

export const Header = () => {
  const lenis = useLenis();
  const pathname = usePathname();
  const toggleRef = useRef<HTMLButtonElement>(null);
  // The menu belongs to the page it was opened on, so arriving anywhere else closes it.
  const [menuPath, setMenuPath] = useState<string | null>(null);
  const isMenuOpen = menuPath === pathname;

  useEffect(() => {
    if (!isMenuOpen || !lenis) return;
    lenis.stop();
    return () => lenis.start();
  }, [isMenuOpen, lenis]);

  const closeMenu = () => setMenuPath(null);

  const scrollToTop = () => {
    closeMenu();
    if (!lenis) return;
    lenis.start();
    lenis.scrollTo(0, { duration: 4 * Math.sqrt(lenis.scroll / lenis.limit), easing: easeInOutCubic });
  };

  return (
    <>
      <MobileMenu isOpen={isMenuOpen} pathname={pathname} onClose={closeMenu} toggleRef={toggleRef} />
      <header className="fixed flex w-full justify-center text-md z-[3] mt-[24px] mix-blend-difference">
        <div className="flex w-[92%] justify-between align-baseline select-none">
          <RollingLink href="/" label="ALAN JIANG" onClick={pathname === '/' ? scrollToTop : undefined} />
          <nav aria-label="Main" className="hidden desk:flex gap-[3rem]">
            {pages.map(({ href, label }) => (
              <RollingLink key={href} href={href} label={label} isCurrent={pathname.startsWith(href)} />
            ))}
          </nav>
          <button
            ref={toggleRef}
            type="button"
            aria-expanded={isMenuOpen}
            aria-controls="mobile-menu"
            className="desk:hidden -m-[14px] p-[14px]"
            onClick={() => setMenuPath(isMenuOpen ? null : pathname)}
          >
            {isMenuOpen ? 'CLOSE' : 'MENU'}
          </button>
        </div>
      </header>
    </>
  );
};
