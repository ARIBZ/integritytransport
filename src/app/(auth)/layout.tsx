'use client';

import * as React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  SidebarProvider,
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarFooter,
  SidebarInset,
  SidebarTrigger,
} from '@/components/ui/sidebar';
import {
  LayoutDashboard,
  Users,
  Package,
  Truck,
  Map,
  Route,
  LogOut,
  Settings,
  ShoppingCart,
  MapPin,
} from 'lucide-react';
import { Logo } from '@/components/common/logo';
import { UserNav } from '@/components/common/user-nav';
import { Separator } from '@/components/ui/separator';

const adminNav = [
  { href: '/admin/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/admin/orders', label: 'Orders', icon: Package },
  { href: '/admin/users', label: 'Users', icon: Users },
  { href: '/admin/drivers', label: 'Drivers', icon: Truck },
  { href: '/admin/live-map', label: 'Live Map', icon: Map },
  { href: '/admin/optimize-route', label: 'Optimize Route', icon: Route },
];

const customerNav = [
  { href: '/customer/dashboard', label: 'Place Order', icon: ShoppingCart },
  { href: '/customer/orders', label: 'My Orders', icon: Package },
  { href: '/customer/track/1', label: 'Track Order', icon: MapPin },
];

const driverNav = [
  { href: '/driver/dashboard', label: 'Available Orders', icon: LayoutDashboard },
  { href: '/driver/my-deliveries', label: 'My Deliveries', icon: Package },
  { href: '/driver/earnings', label: 'Earnings', icon: Users },
];

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const role = pathname.split('/')[1];

  let navItems = adminNav;
  let title = 'Admin Panel';

  if (role === 'customer') {
    navItems = customerNav;
    title = 'Customer Portal';
  } else if (role === 'driver') {
    navItems = driverNav;
    title = 'Driver Portal';
  }

  return (
    <SidebarProvider>
      <Sidebar>
        <SidebarHeader>
          <div className="flex items-center justify-between">
            <Logo />
            <div className="md:hidden">
              <SidebarTrigger />
            </div>
          </div>
        </SidebarHeader>
        <Separator />
        <SidebarContent>
          <SidebarMenu>
            {navItems.map((item) => (
              <SidebarMenuItem key={item.href}>
                <Link href={item.href} legacyBehavior passHref>
                  <SidebarMenuButton
                    asChild
                    isActive={pathname.startsWith(item.href)}
                    tooltip={item.label}
                  >
                    <a>
                      <item.icon />
                      <span>{item.label}</span>
                    </a>
                  </SidebarMenuButton>
                </Link>
              </SidebarMenuItem>
            ))}
          </SidebarMenu>
        </SidebarContent>
        <Separator />
        <SidebarFooter>
          <SidebarMenu>
             <SidebarMenuItem>
                <SidebarMenuButton tooltip="Settings">
                    <Settings/>
                    <span>Settings</span>
                </SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem>
                <Link href="/login" legacyBehavior passHref>
                    <SidebarMenuButton asChild tooltip="Logout">
                        <a>
                            <LogOut/>
                            <span>Logout</span>
                        </a>
                    </SidebarMenuButton>
                </Link>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarFooter>
      </Sidebar>
      <SidebarInset>
        <header className="flex h-14 items-center justify-between border-b bg-card p-4 lg:p-6">
          <div className="flex items-center gap-4">
            <div className="md:hidden">
              <SidebarTrigger />
            </div>
            <h1 className="text-xl font-semibold font-headline">{title}</h1>
          </div>
          <UserNav />
        </header>
        <main className="flex-1 p-4 lg:p-6">{children}</main>
      </SidebarInset>
    </SidebarProvider>
  );
}
