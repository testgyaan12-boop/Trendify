"use client";

import {
  Apple,
  Dumbbell,
  LayoutDashboard,
  LineChart,
  Target,
} from "lucide-react";
import { usePathname } from "next/navigation";
import Link from "next/link";

import {
  Sidebar,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarTrigger,
} from "@/components/ui/sidebar";
import { Button } from "./ui/button";

const navItems = [
  {
    href: "/dashboard",
    icon: LayoutDashboard,
    label: "Dashboard",
  },
  {
    href: "/diet-plan",
    icon: Apple,
    label: "Diet Plan",
  },
  {
    href: "/exercise-routine",
    icon: Dumbbell,
    label: "Exercise Routine",
  },
  {
    href: "/progress-tracker",
    icon: LineChart,
    label: "Progress Tracker",
  },
];

export function AppSidebar() {
  const pathname = usePathname();

  return (
    <Sidebar>
      <SidebarHeader>
        <div className="flex items-center gap-2">
          <Button variant="ghost" size="icon" className="shrink-0" asChild>
            <Link href="/dashboard">
              <Target className="size-5 text-primary" />
            </Link>
          </Button>
          <h1 className="text-lg font-semibold tracking-tight">FitJourney</h1>
          <div className="ml-auto">
            <SidebarTrigger />
          </div>
        </div>
      </SidebarHeader>
      <SidebarMenu>
        {navItems.map((item) => (
          <SidebarMenuItem key={item.href}>
            <Button
              asChild
              variant="ghost"
              className="w-full justify-start"
              aria-current={pathname.startsWith(item.href) ? "page" : undefined}
            >
              <Link href={item.href}>
                <item.icon className="mr-2 h-4 w-4" />
                {item.label}
              </Link>
            </Button>
          </SidebarMenuItem>
        ))}
      </SidebarMenu>
    </Sidebar>
  );
}
