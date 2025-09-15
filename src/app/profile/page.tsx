
"use client";

import { useAuth } from "@/lib/auth";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Separator } from "@/components/ui/separator";
import Link from "next/link";
import { User, Mail, ShoppingBag, LogOut } from "lucide-react";
import {
    Breadcrumb,
    BreadcrumbItem,
    BreadcrumbLink,
    BreadcrumbList,
    BreadcrumbPage,
    BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";

export default function ProfilePage() {
  const { isLoggedIn, logout } = useAuth();
  const router = useRouter();

  // Dummy user data
  const user = {
    name: "John Doe",
    email: "john.doe@example.com",
    avatar: "https://picsum.photos/seed/profile/200",
  };

  const handleLogout = () => {
    logout();
    router.push("/");
  };

  if (!isLoggedIn) {
    return (
      <div className="container mx-auto px-4 py-8 text-center">
        <h1 className="text-2xl font-bold mb-4">Access Denied</h1>
        <p className="text-muted-foreground mb-8">Please log in to view your profile.</p>
        <Button asChild>
          <Link href="/login">Login</Link>
        </Button>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
       <Breadcrumb className="mb-8">
            <BreadcrumbList>
                <BreadcrumbItem>
                    <BreadcrumbLink asChild>
                        <Link href="/">Home</Link>
                    </BreadcrumbLink>
                </BreadcrumbItem>
                <BreadcrumbSeparator />
                <BreadcrumbItem>
                    <BreadcrumbPage>My Profile</BreadcrumbPage>
                </BreadcrumbItem>
            </BreadcrumbList>
        </Breadcrumb>
      <h1 className="text-3xl font-bold mb-8">My Profile</h1>
      <Card className="max-w-2xl mx-auto">
        <CardHeader className="text-center">
          <Avatar className="w-24 h-24 mx-auto mb-4 border-4 border-primary">
            <AvatarImage src={user.avatar} alt={user.name} />
            <AvatarFallback>{user.name.charAt(0)}</AvatarFallback>
          </Avatar>
          <CardTitle className="text-2xl">{user.name}</CardTitle>
          <CardDescription>{user.email}</CardDescription>
        </CardHeader>
        <CardContent>
          <Separator />
          <div className="mt-6 space-y-4">
            <Link href="/profile/account-details" className="flex items-center p-3 rounded-lg hover:bg-secondary">
              <User className="mr-3 h-5 w-5 text-muted-foreground" />
              <span>Account Details</span>
            </Link>
            <Link href="/orders" className="flex items-center p-3 rounded-lg hover:bg-secondary">
              <ShoppingBag className="mr-3 h-5 w-5 text-muted-foreground" />
              <span>My Orders</span>
            </Link>
             <Button variant="ghost" onClick={handleLogout} className="flex items-center p-3 rounded-lg hover:bg-secondary w-full justify-start text-destructive hover:text-destructive-foreground">
                <LogOut className="mr-3 h-5 w-5" />
                <span>Logout</span>
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
