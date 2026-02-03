import { ReactNode } from 'react';

// @project
import SWRProvider from '@/sections/blog/api/SWRProvider';

/***************************  LAYOUT - BLOG  ***************************/

export default function BlogLayout({ children }: { children: ReactNode }) {
  return <SWRProvider>{children}</SWRProvider>;
}
