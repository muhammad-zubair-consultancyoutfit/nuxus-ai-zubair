import { ReactNode } from 'react';
import { Navbar } from '@/components/layout';

export default function MainLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <Navbar />
      {children}
    </>
  );
}