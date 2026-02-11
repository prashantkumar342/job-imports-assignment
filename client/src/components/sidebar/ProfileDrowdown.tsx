"use client";

import { LogOut, User, Settings, ChevronsUpDown } from "lucide-react";
import { useRouter } from "next/navigation";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

import { SidebarMenu, SidebarMenuButton, SidebarMenuItem } from "@/components/ui/sidebar";
import { Avatar, AvatarImage } from "@/components/ui/avatar";

interface AuthUser {
  name: string;
  email: string;
  avatar?: string;
}

export function ProfileDropdown({ user, onLogoutAction }: { user: AuthUser | null; onLogoutAction: () => void }) {
  const router = useRouter();

  return (
    <SidebarMenu>
      <SidebarMenuItem>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <SidebarMenuButton size="lg" className="border border-border/50 hover:shadow-md transition-all rounded-md">
              <Avatar className="h-9 w-9">
                <AvatarImage
                  src={user?.avatar || "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQnk1InKUk-F21Vh9Ti2SuzHO8ygAqHG3Uemg&s"}
                />
              </Avatar>

              <div className="grid flex-1 text-left text-sm leading-tight">
                <span className="truncate font-semibold">{user?.name}</span>
                <span className="truncate text-xs text-muted-foreground">{user?.email}</span>
              </div>

              <ChevronsUpDown className="h-4 w-4 text-muted-foreground" />
            </SidebarMenuButton>
          </DropdownMenuTrigger>

          <DropdownMenuContent className="min-w-56 rounded-xl" align="start" side="right" sideOffset={6}>
            <DropdownMenuLabel className="text-xs text-muted-foreground font-semibold">Account</DropdownMenuLabel>

            <DropdownMenuItem className="cursor-pointer" onClick={() => router.push("/dashboard/profile")}>
              <User className="mr-2 h-4 w-4" />
              Profile
            </DropdownMenuItem>

            <DropdownMenuItem className="cursor-pointer" onClick={() => router.push("/dashboard/settings")}>
              <Settings className="mr-2 h-4 w-4" />
              Settings
            </DropdownMenuItem>

            <DropdownMenuSeparator />

            <DropdownMenuItem onClick={onLogoutAction} className="cursor-pointer text-destructive focus:text-destructive">
              <LogOut className="mr-2 h-4 w-4" />
              Logout
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </SidebarMenuItem>
    </SidebarMenu>
  );
}
