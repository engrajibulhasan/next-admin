import { PrivateLayoutContent } from '@/components/layout/privateLayout';

export default function PrivateLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return <PrivateLayoutContent children={children} />;
}
