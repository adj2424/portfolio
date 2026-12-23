import type { Metadata } from 'next';
import { NextPage } from '@/components/NextPage';
import { PageTitle } from '@/components/PageTitle';

export const metadata: Metadata = { title: 'Not found' };

const NotFound = () => (
  <>
    <PageTitle title="404" aside="THIS PAGE DOES NOT EXIST" />
    <NextPage href="/" label="ALAN JIANG" />
  </>
);

export default NotFound;
