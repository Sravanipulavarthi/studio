"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  BookOpen,
  History,
  LayoutDashboard,
  PawPrint,
  Users,
  Map,
  Bell,
  Phone,
  FilePlus2,
  Archive,
  ShieldCheck,
  Stethoscope,
} from "lucide-react";
import {
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarFooter,
} from "@/components/ui/sidebar";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";

const navItems = [
  { href: "/dashboard", icon: LayoutDashboard, label: "Dashboard" },
  { href: "/dashboard/diagnosis", icon: FilePlus2, label: "New Diagnosis" },
  { href: "/dashboard/doctors", icon: Stethoscope, label: "Doctors" },
  { href: "/dashboard/doctor", icon: Users, label: "Doctor Portal" },
  { href: "/dashboard/history", icon: History, label: "Case History" },
  { href: "/dashboard/records", icon: Archive, label: "Records" },
  { href: "/dashboard/assignment", icon: Users, label: "Manual Assignment" },
  { href: "/dashboard/vaccination", icon: ShieldCheck, label: "Vaccination" },
  { href: "/dashboard/map", icon: Map, label: "Nearby Vets" },
  { href: "/dashboard/diseases", icon: BookOpen, label: "Disease Info" },
  { href: "/dashboard/alerts", icon: Bell, label: "Alerts" },
  { href: "/dashboard/support", icon: Phone, label: "Support" },
];

export function DashboardNav() {
  const pathname = usePathname();

  return (
    <Sidebar>
      <SidebarHeader>
        <div className="flex items-center gap-2 p-2">
          <PawPrint className="h-8 w-8 text-primary" />
          <span className="text-xl font-bold font-headline">VetConnect Pro</span>
        </div>
      </SidebarHeader>
      <SidebarContent className="p-2">
        <SidebarMenu>
          {navItems.map((item) => (
            <SidebarMenuItem key={item.href}>
              <Link href={item.href}>
                <SidebarMenuButton
                  isActive={pathname.startsWith(item.href) && (item.href !== '/dashboard' || pathname === '/dashboard')}
                  tooltip={item.label}
                >
                  <item.icon />
                  <span>{item.label}</span>
                </SidebarMenuButton>
              </Link>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </SidebarContent>
      <SidebarFooter>
        <div className="flex items-center gap-3 p-4">
          <Avatar>
            <AvatarImage src="https://picsum.photos/seed/avatar/40/40" />
            <AvatarFallback>FN</AvatarFallback>
          </Avatar>
          <div className="flex flex-col">
            <span className="text-sm font-semibold">Farmer Naidu</span>
            <span className="text-xs text-muted-foreground">farmer@example.com</span>
          </div>
        </div>
        <Link href="/" className="p-2">
          <Button variant="outline" className="w-full">
            Logout
          </Button>
        </Link>
      </SidebarFooter>
    </Sidebar>
  );
}
