"use client";

import {
  HandCoins,
  Home,
  Info,
  Landmark,
  MessageSquareQuote,
  Mic,
} from "lucide-react";
import { usePathname } from "next/navigation";
import Link from "next/link";

import {
  Sidebar,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuItem,
  SidebarTrigger,
} from "@/components/ui/sidebar";
import { Button } from "./ui/button";

const navItems = [
  {
    href: "/home",
    icon: Home,
    label: "Home",
  },
  {
    href: "/donations",
    icon: HandCoins,
    label: "Donations",
  },
  {
    href: "/q-a",
    icon: MessageSquareQuote,
    label: "Q & A",
  },
  {
    href: "/sermons",
    icon: Mic,
    label: "Sermons",
  },
  {
    href: "/team",
    icon: Info,
    label: "Our Team",
  },
];

export function AppSidebar() {
  const pathname = usePathname();

  return (
    <Sidebar>
      <SidebarHeader>
        <div className="flex items-center gap-2">
          <Button variant="ghost" size="icon" className="shrink-0" asChild>
            <Link href="/home">
              <Landmark className="size-6 text-primary" />
            </Link>
          </Button>
          <h1 className="text-xl font-semibold tracking-tight">
            Furkaniya Masjid
          </h1>
          <div className="ml-auto flex items-center gap-2">
            <Button asChild variant="outline" size="sm">
                <Link href="/donations">
                    <HandCoins className="mr-2 h-4 w-4" />
                    Donate
                </Link>
            </Button>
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
