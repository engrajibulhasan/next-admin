import { ReactNode } from 'react';
import { SidebarInset, SidebarProvider } from '@/components/ui';
import { AppSidebar } from '@/components/feature/sidebar/app-sidebar';
import { LayoutHeader } from './header';

export const PrivateLayoutContent = ({
  children,
}: Readonly<{
  children: ReactNode;
}>) => {
  return (
    <SidebarProvider>
      <AppSidebar />
      <SidebarInset>
        <LayoutHeader />
        {children}
      </SidebarInset>
    </SidebarProvider>
  );
};
