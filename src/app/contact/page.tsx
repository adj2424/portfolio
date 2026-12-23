import type { Metadata } from 'next';
import { ContactFooter } from '@/components/ContactFooter';
import { ContactInvite } from '@/components/ContactInvite';
import { ExternalLink } from '@/components/ExternalLink';
import { Rule } from '@/components/Rule';
import { rowNumber } from '@/utils';

export const metadata: Metadata = {
  title: 'Contact',
  description: 'Get in touch with Alan Jiang by email, LinkedIn, Instagram or GitHub.'
};

const socials = [
  { label: 'LINKEDIN', href: 'https://www.linkedin.com/in/alanjiang24/' },
  { label: 'INSTAGRAM', href: 'https://www.instagram.com/alanjiang24/' },
  { label: 'GITHUB', href: 'https://www.github.com/adj2424' }
];

const ContactPage = () => (
  <div className="relative bg-light pt-[8rem] pb-[18rem] mob:pb-[28rem] text-dark">
    <ContactInvite />
    <div className="w-[91%] mx-auto mt-[6rem]">
      <Rule />
      {socials.map(({ label, href }, i) => (
        <div key={label}>
          <ExternalLink
            href={href}
            className="group grid grid-cols-[.5fr_6fr_auto] items-center py-[3rem] mob:grid-cols-[4.5rem_1fr_auto]"
          >
            <span className="text-md">{rowNumber(i)}</span>
            <span className="text-xl leading-none transition-transform duration-500 group-hover:translate-x-[2rem]">
              {label}
            </span>
            <svg viewBox="0 0 32 32" aria-hidden className="w-[5rem] fill-accent">
              <polygon points="10 6 10 8 22.59 8 6 24.59 7.41 26 24 9.41 24 22 26 22 26 6 10 6" />
            </svg>
          </ExternalLink>
          <Rule />
        </div>
      ))}
    </div>
    <ContactFooter />
  </div>
);

export default ContactPage;
