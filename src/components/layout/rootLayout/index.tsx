import { ReactNode } from 'react';

import { ReduxProvider } from '@/providers/ReduxProvider';
import { Toaster } from 'react-hot-toast';

export const RootLayoutContent = ({
  children,
}: Readonly<{
  children: ReactNode;
}>) => {
  return (
    <ReduxProvider>
      {children}
      <Toaster
        position="top-right"
        toastOptions={{
          duration: 4000,
          style: {
            background: '#363636',
            color: '#fff',
          },
          success: {
            duration: 3000,
          },
        }}
      />
    </ReduxProvider>
  );
};
