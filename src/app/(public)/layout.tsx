import { ReactNode } from 'react';
import { PublicLayoutContent } from '@/components/layout';

export default function PublicLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return <PublicLayoutContent children={children} />;
}
