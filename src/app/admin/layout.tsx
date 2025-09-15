
"use client";

import Link from "next/link";
import { Shield } from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { useAuth } from "@/lib/auth";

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
    </div>
  );
}

    

    