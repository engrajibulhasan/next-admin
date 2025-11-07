'use client';

import {
  Binary,
  Book,
  Boxes,
  Building,
  CheckIcon,
  Cog,
  Flag,
  Globe,
  Handshake,
  House,
  LayoutGrid,
  List,
  Moon,
  Store,
  Sun,
  Users,
} from 'lucide-react';
import * as React from 'react';

import {
  Button,
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui';
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  useSidebar,
} from '@/components/ui/sidebar';
import { useTheme } from 'next-themes';
import { NavMain } from './nav-main';
import { NavProjects } from './nav-projects';
import { NavUser } from './nav-user';

// This is sample data.
const data = {
  user: {
    name: 'Rajibul Hasan',
    email: 'rajibul@yaana.com',
    avatar: '/avatars/shadcn.jpg',
  },
  teams: [
    {
      name: 'Shop Dashboard',
      logo: Store,
      plan: 'Enterprise',
    },
    {
      name: 'E-commerce Dashboard',
      logo: Globe,
      plan: 'Startup',
    },
    {
      name: 'Reseller Dashboard',
      logo: Handshake,
      plan: 'Free',
    },
  ],
  hotMenu: [
    {
      name: 'Home',
      url: '/dashboard',
      icon: House,
    },
    {
      name: 'Case Type',
      url: '/case',
      icon: Book,
    },
    {
      name: 'Service Providers',
      url: '/case',
      icon: Building,
    },
    {
      name: 'Approve Service Provider',
      url: '/case',
      icon: CheckIcon,
    },
    {
      name: 'Administration',
      url: '/case',
      icon: Flag,
    },
    {
      name: 'Manage Legal Documents',
      url: '/case',
      icon: List,
    },
  ],
  navMain: [
    {
      title: 'Help',
      url: '#',
      icon: Book,
      items: [
        {
          title: 'Post System Message',
          url: '#',
        },
        {
          title: 'View Posted Messages',
          url: '#',
        },
        {
          title: 'Ticket For Service Provider',
          url: '#',
        },
      ],
    },
    {
      title: 'System Settings',
      url: '#',
      icon: Cog,
      items: [
        {
          title: 'Manage Dictionaries',
          url: '#',
        },
        {
          title: 'Manage Configuration Attributes',
          url: '#',
        },
        {
          title: 'Reindex Data',
          url: '#',
        },
      ],
    },
    {
      title: 'Pricing',
      url: '#',
      icon: List,
      items: [
        {
          title: 'Historical Records Pricing',
          url: '#',
        },
        {
          title: 'Servilence  Pricing',
          url: '#',
        },
      ],
    },
  ],
  settings: [
    {
      title: 'Products',
      url: '#',
      icon: Boxes,
      isActive: false,
      items: [
        {
          title: 'Add New',
          url: '/product/new',
        },
        {
          title: 'Manage Products',
          url: '/product/products',
        },
        {
          title: 'Category',
          url: '/product/category',
        },
        {
          title: 'Sub-Category',
          url: '/product/sub-category',
        },
      ],
    },
    {
      title: 'Shop',
      url: '#',
      icon: Store,
      isActive: false,
      items: [
        {
          title: 'Add New',
          url: 'shop/new',
        },
        {
          title: 'Manage Shop',
          url: 'shop/shops',
        },
        {
          title: 'Shop Users',
          url: 'shop/users',
        },
      ],
    },
    {
      title: 'Promo',
      url: '#',
      icon: Binary,
      items: [
        {
          title: 'Add New',
          url: 'promo/new',
        },
        {
          title: 'Manage Promo',
          url: 'promo/promos',
        },
      ],
    },
    {
      title: 'Users',
      url: '#',
      icon: Users,
      items: [
        {
          title: 'E-commerce Users',
          url: 'users/e-commerce',
        },
        {
          title: 'Promo Users',
          url: 'users/promo',
        },
        {
          title: 'Reseller Users',
          url: 'users/resellers',
        },
        {
          title: 'Blacklist',
          url: 'users/blacklist',
        },
        {
          title: 'Force password change',
          url: 'users/force-password-change',
        },
      ],
    },
  ],
};

export function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
  const { state, toggleSidebar } = useSidebar();
  const { setTheme } = useTheme();
  console.log('The state', state);

  return (
    <Sidebar collapsible="icon" {...props}>
      <SidebarHeader className="p-4 flex-row items-center justify-between">
        {state === 'collapsed' ? (
          <span title="Admin Panel" onClick={() => toggleSidebar()}>
            <LayoutGrid />
          </span>
        ) : (
          <>
            <div className="flex justify-start gap-x-1">
              <LayoutGrid />
              <h1>Admin Dashboard</h1>
            </div>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline" size="icon">
                  <Sun className="h-[1.2rem] w-[1.2rem] scale-100 rotate-0 transition-all dark:scale-0 dark:-rotate-90" />
                  <Moon className="absolute h-[1.2rem] w-[1.2rem] scale-0 rotate-90 transition-all dark:scale-100 dark:rotate-0" />
                  <span className="sr-only">Toggle theme</span>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuItem onClick={() => setTheme('light')}>Light</DropdownMenuItem>
                <DropdownMenuItem onClick={() => setTheme('dark')}>Dark</DropdownMenuItem>
                <DropdownMenuItem onClick={() => setTheme('system')}>System</DropdownMenuItem>
                <DropdownMenuItem onClick={() => setTheme('blue')}>Blue</DropdownMenuItem>
                <DropdownMenuItem onClick={() => setTheme('sunset')}>Sunset</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </>
        )}
      </SidebarHeader>
      <SidebarContent>
        <NavProjects projects={data.hotMenu} title="" />
        <NavMain items={data.navMain} title="" />
        {/* <NavMain items={data.settings} title="Settings" /> */}
      </SidebarContent>
      <SidebarFooter>
        <NavUser user={data.user} />
      </SidebarFooter>
      {/* <SidebarRail /> */}
    </Sidebar>
  );
}
