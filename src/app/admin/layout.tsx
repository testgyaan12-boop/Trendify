
"use client";

import Link from "next/link";
import { Home, Package, Shield, ShoppingCart } from "lucide-react";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import { useAuth } from "@/lib/auth";

const AdminFooter = () => {
    const pathname = usePathname();
    const navItems = [
        { href: "/admin", label: "Dashboard", icon: Home },
        { href: "/admin/products", label: "Products", icon: Package },
        { href: "/admin/orders", label: "Orders", icon: ShoppingCart },
    ];
    return (
        <div className="fixed bottom-0 left-0 right-0 bg-background border-t shadow-lg z-50">
            <div className="container mx-auto px-4 h-16 flex justify-around items-center">
                {navItems.map(({ href, label, icon: Icon }) => (
                    <Link key={label} href={href} className={cn(
                        "flex flex-col items-center hover:text-primary gap-1",
                        pathname === href ? "text-primary font-semibold" : "text-muted-foreground"
                    )}>
                        <Icon className="h-6 w-6"/>
                        <span className="text-xs">{label}</span>
                    </Link>
                ))}
            </div>
        </div>
    )
}


export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const router = useRouter();
  const { isAdmin, isLoading } = useAuth();
  const [isAuthorized, setIsAuthorized] = useState(false);

  useEffect(() => {
    if (!isLoading) {
      if (!isAdmin) {
        router.replace('/login/admin');
      } else {
        setIsAuthorized(true);
      }
    }
  }, [isAdmin, isLoading, router]);

  if (isLoading || !isAuthorized) {
    // You can show a global loader here, or a blank screen.
    // Returning null is fine for initial loads.
    return null;
  }

  return (
    <div className="min-h-screen flex flex-col bg-secondary/50">
        <header className="sticky top-0 z-40 w-full border-b bg-background">
             <div className="container flex h-14 items-center">
                 <Link href="/admin" className="flex items-center space-x-2">
                    <Shield className="h-6 w-6" />
                    <span className="font-bold">Admin Panel</span>
                </Link>
             </div>
        </header>
        <main className="flex-grow pb-20">
             {children}
        </main>
        <AdminFooter />
    </div>
  );
}
