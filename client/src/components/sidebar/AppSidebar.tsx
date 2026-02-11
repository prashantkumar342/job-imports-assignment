"use client";

import Link from "next/link";
import { Home, Briefcase, History } from "lucide-react";

import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar";
import { ProfileDropdown } from "./ProfileDrowdown";
import { useAuth } from "@/hooks/api/useAuth";
import { useAuthStore } from "@/store/auth.store";

export default function AppSidebar() {
  const { logout: logoutApi } = useAuth();
  const { userData, logout, isAuth } = useAuthStore();

  const menuItems = [
    { icon: Home, label: "Dashboard", href: "/dashboard" },
    { icon: Briefcase, label: "Jobs", href: "/jobs" },
    { icon: History, label: "Import Logs", href: "/import-logs" },
  ];

  const handleLogout = async () => {
    try {
      await logoutApi();
      logout();
      window.location.href = "/";
    } catch (error) {
      console.error("Logout failed:", error);
    }
  };
  if (!isAuth) return null;

  return (
    <Sidebar className="border-r">
      <SidebarHeader>
        <ProfileDropdown user={userData} onLogoutAction={handleLogout} />
      </SidebarHeader>

      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel className="text-muted-foreground font-semibold">Job Admin</SidebarGroupLabel>

          <SidebarGroupContent>
            <SidebarMenu>
              {menuItems.map((item) => (
                <SidebarMenuItem key={item.label}>
                  <SidebarMenuButton asChild className="rounded-md py-5">
                    <Link href={item.href} className="flex items-center gap-2">
                      <item.icon className="h-4 w-4" />
                      <span className="font-medium">{item.label}</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
    </Sidebar>
  );
}
