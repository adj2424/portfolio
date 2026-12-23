'use client';

import { useSyncExternalStore } from 'react';
import { getAge } from '@/utils';

const neverChanges = () => () => {};
const getYear = () => new Date().getFullYear();

/** Age today, even on a page prerendered before the last birthday. */
export const useAge = (): number => useSyncExternalStore(neverChanges, getAge, () => Number(process.env.BUILD_AGE));

/** The same age as text, for server components. */
export const Age = () => useAge();

/** Current year, even on a page prerendered last year. */
export const useYear = (): number => useSyncExternalStore(neverChanges, getYear, () => Number(process.env.BUILD_YEAR));
