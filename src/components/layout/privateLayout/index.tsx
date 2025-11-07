import { AppSidebar } from '@/components/feature/sidebar/app-sidebar';
import { SidebarInset, SidebarProvider } from '@/components/ui';
import { ReactNode } from 'react';
import { LayoutHeader } from './header';

export const PrivateLayoutContent = ({
  children,
}: Readonly<{
  children: ReactNode;
}>) => {
  return (
    <SidebarProvider>
      <AppSidebar className="bg-gray-500" />
      <SidebarInset>
        <LayoutHeader />
        {children}
      </SidebarInset>
    </SidebarProvider>
  );
};
