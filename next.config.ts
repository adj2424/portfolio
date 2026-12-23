import type { NextConfig } from 'next';
import { getAge } from './src/utils';

const nextConfig: NextConfig = {
  env: {
    // Hydration has to match the prerendered HTML, so the first client render uses the same values the
    // build did. useAge and useYear swap in today's values straight after.
    BUILD_AGE: String(getAge()),
    BUILD_YEAR: String(new Date().getFullYear())
  }
};

export default nextConfig;
