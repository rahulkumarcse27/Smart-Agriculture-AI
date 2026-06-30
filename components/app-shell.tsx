"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Bell, Search } from "lucide-react";

import { AppSidebar } from "@/components/app-sidebar";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import {
  SidebarInset,
  SidebarProvider,
  SidebarTrigger,
} from "@/components/ui/sidebar";

export function AppShell({ children }: { children: React.ReactNode }) {
  const router = useRouter();

  const [user, setUser] = useState<any>(null);

  useEffect(() => {
    const savedUser = localStorage.getItem("user");

    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
  }, []);

  const logout = () => {
    localStorage.removeItem("user");
    router.push("/login");
  };

  return (
    <SidebarProvider>
      <AppSidebar />
      <SidebarInset>
        <header className="sticky top-0 z-50 flex h-20 items-center gap-3 border-b border-slate-800 bg-[#020817]/95 px-6 backdrop-blur-xl">
          <SidebarTrigger className="-ml-1" />
          <Separator orientation="vertical" className="mr-2 h-4" />
          <div className="relative hidden flex-1 items-center md:flex">
            <Search className="pointer-events-none absolute left-3 size-4 text-muted-foreground" />
            <Input
              placeholder="Search fields, crops, reports, recommendations..."
              className="
    h-11
    max-w-3xl
    pl-10
    bg-slate-900/60
    border-slate-700
    text-white
    rounded-xl
    focus:border-green-500
  "
            />
          </div>
          <div className="ml-auto flex items-center gap-2">
            <Button
              variant="ghost"
              size="icon"
              className="relative text-slate-300 hover:bg-slate-800"
            >
              <Bell className="size-5" />
              <span className="absolute right-2 top-2 size-2 rounded-full bg-primary" />
            </Button>
            <div className="flex items-center gap-3">
              <div className="text-right">
                <p className="text-sm font-medium">{user?.user || "Guest"}</p>

                <p className="text-xs text-gray-500">{user?.role || "user"}</p>
              </div>

              <Avatar className="h-11 w-11 border-2 border-green-500">
                <AvatarImage src="/farmer-avatar.png" alt="User avatar" />
                <AvatarFallback>RK</AvatarFallback>
              </Avatar>
              <Button variant="destructive" size="sm" onClick={logout}>
                Logout
              </Button>
            </div>
          </div>
        </header>
        <main
          className="
    flex flex-1 flex-col gap-6
    p-6 md:p-8
    bg-gradient-to-br
    from-[#020617]
    via-[#07111f]
    to-[#020617]
    min-h-screen
  "
        >
          {children}
        </main>
      </SidebarInset>
    </SidebarProvider>
  );
}
