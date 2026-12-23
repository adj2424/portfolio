'use client';

import { EmailLink } from '@/components/EmailLink';
import { RollingLink } from '@/components/RollingLink';
import { useYear } from '@/hooks/today';

const socials = [
  { label: 'LINKEDIN', href: 'https://www.linkedin.com/in/alanjiang24/' },
  { label: 'INSTAGRAM', href: 'https://www.instagram.com/alanjiang24/' },
  { label: 'GITHUB', href: 'https://www.github.com/adj2424' }
];

/** Three columns of small print, stacked and centered on mobile. */
export const ContactFooter = () => {
  const year = useYear();

  return (
    <div className="absolute flex flex-col bottom-[24px] w-full text-md text-dark">
      <div className="flex flex-wrap w-full justify-center items-center">
        <div style={{ width: 'clamp(225px, 30%, 33.33%)' }} className="text-left mob:text-center">
          ALAN JIANG
        </div>
        <div style={{ width: 'clamp(325px, 30%, 33.33%)' }}>
          <EmailLink className="text-center" />
        </div>
        <div style={{ width: 'clamp(250px, 30%, 33.33%)' }} className="text-right mob:text-center">
          DESIGNED & CODED BY ME
        </div>
      </div>
      <div className="flex flex-wrap w-full justify-center items-center">
        <div style={{ width: 'clamp(225px, 30%, 50%)' }} className="text-left mob:text-center">
          SOFTWARE ENGINEER
        </div>
        <div style={{ width: 'clamp(325px, 30%, 33.33%)' }} className="flex justify-center">
          <div style={{ width: 'clamp(325px, 80%, 100%)' }} className="flex justify-around">
            {socials.map(social => (
              <RollingLink key={social.label} {...social} />
            ))}
          </div>
        </div>
        <div style={{ width: 'clamp(225px, 30%, 50%)' }} className="text-right mob:text-center">
          © ALAN JIANG {year}
        </div>
      </div>
    </div>
  );
};
