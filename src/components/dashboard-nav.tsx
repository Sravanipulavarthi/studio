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
  LogOut,
  User,
  HeartPulse,
  Settings,
} from "lucide-react";
import {
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarFooter,
  SidebarSeparator,
  SidebarGroup,
  SidebarGroupLabel,
} from "@/components/ui/sidebar";
import { useUser } from "@/firebase";

const farmerNavItems = [
  { href: "/dashboard", icon: LayoutDashboard, label: "Dashboard" },
  { href: "/dashboard/diagnosis", icon: FilePlus2, label: "New Diagnosis" },
  { href: "/dashboard/doctors", icon: Stethoscope, label: "Doctors" },
  { href: "/dashboard/history", icon: History, label: "Case History" },
  { href: "/dashboard/vaccination", icon: ShieldCheck, label: "Vaccination" },
  { href: "/dashboard/map", icon: Map, label: "Nearby Vets" },
  { href: "/dashboard/diseases", icon: BookOpen, label: "Disease Info" },
];

const doctorNavItems = [
    { href: "/dashboard/doctor", icon: HeartPulse, label: "Doctor Dashboard" },
];

const generalNavItems = [
    { href: "/dashboard/alerts", icon: Bell, label: "Alerts" },
    { href: "/dashboard/profile", icon: Settings, label: "Profile Settings" },
    { href: "/dashboard/support", icon: Phone, label: "Support" },
];

export function DashboardNav() {
  const pathname = usePathname();
  const { user } = useUser();

  const getInitial = (name?: string | null) => {
    if (!name) return "U";
    return name.charAt(0).toUpperCase();
  };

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
            <SidebarGroup>
                <SidebarGroupLabel>Farmer Tools</SidebarGroupLabel>
                 {farmerNavItems.map((item) => (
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
            </SidebarGroup>
            
            <SidebarSeparator />

            <SidebarGroup>
                <SidebarGroupLabel>Doctor Portal</SidebarGroupLabel>
                 {doctorNavItems.map((item) => (
                    <SidebarMenuItem key={item.href}>
                    <Link href={item.href}>
                        <SidebarMenuButton
                        isActive={pathname.startsWith(item.href)}
                        tooltip={item.label}
                        >
                        <item.icon />
                        <span>{item.label}</span>
                        </SidebarMenuButton>
                    </Link>
                    </SidebarMenuItem>
                ))}
            </SidebarGroup>

            <SidebarSeparator />
            
            <SidebarGroup>
                <SidebarGroupLabel>General</SidebarGroupLabel>
                 {generalNavItems.map((item) => (
                    <SidebarMenuItem key={item.href}>
                    <Link href={item.href}>
                        <SidebarMenuButton
                        isActive={pathname.startsWith(item.href)}
                        tooltip={item.label}
                        >
                        <item.icon />
                        <span>{item.label}</span>
                        </SidebarMenuButton>
                    </Link>
                    </SidebarMenuItem>
                ))}
            </SidebarGroup>
        </SidebarMenu>
      </SidebarContent>
      <SidebarFooter>
        <Link href="/" className="p-2">
          <SidebarMenuButton>
            <LogOut />
            Logout
          </SidebarMenuButton>
        </Link>
      </SidebarFooter>
    </Sidebar>
  );
}
