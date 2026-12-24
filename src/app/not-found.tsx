import type { Metadata } from 'next';
import { NextPage } from '@/components/NextPage';

export const metadata: Metadata = { title: 'Not found' };

// Fills most of the screen, up to the site's display size.
const titleSize = 'min(15rem, 23.33vw)';

const NotFound = () => (
  <>
    <div className="flex min-h-[70svh] w-[91%] mx-auto flex-wrap content-end items-end justify-between gap-x-[4rem] gap-y-[2rem] pt-[12rem] pb-[5rem]">
      <div className="overflow-hidden">
        <h1
          className="title-rise leading-[0.95]"
          style={{ fontSize: titleSize, letterSpacing: `calc(${titleSize} * -0.02)` }}
        >
          404
        </h1>
      </div>
      <div className="text-md pb-[1rem]">THIS PAGE DOES NOT EXIST</div>
    </div>
    <NextPage href="/" label="ALAN JIANG" />
  </>
);

export default NotFound;
