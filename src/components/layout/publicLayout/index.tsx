import { ReactNode } from 'react';

export const PublicLayoutContent = ({
  children,
}: Readonly<{
  children: ReactNode;
}>) => {
  return <> {children} </>;
};
