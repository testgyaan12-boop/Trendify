
"use client";

import { useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { useAuth } from "@/lib/auth";
import { toast } from "sonner";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

export default function AccountDetailsPage() {
  const { isLoggedIn } = useAuth();
  
  // Dummy user data - in a real app, this would come from your auth context or an API
  const [user, setUser] = useState({
    name: "John Doe",
    email: "john.doe@example.com",
  });

  const [address, setAddress] = useState({
    street: "123 Main St",
    city: "Anytown",
    state: "CA",
    zip: "12345",
  });

  const handleProfileUpdate = (e: React.FormEvent) => {
    e.preventDefault();
    // Logic to update profile would go here
    toast.success("Profile updated successfully!");
  };

  const handlePasswordChange = (e: React.FormEvent) => {
    e.preventDefault();
    // Logic to change password would go here
    toast.success("Password changed successfully!");
  };

   const handleAddressUpdate = (e: React.FormEvent) => {
    e.preventDefault();
    // Logic to update address would go here
    toast.success("Address saved successfully!");
  };

  if (!isLoggedIn) {
     return (
      <div className="container mx-auto px-4 py-8 text-center">
        <h1 className="text-2xl font-bold mb-4">Access Denied</h1>
        <p className="text-muted-foreground mb-8">Please log in to view your account details.</p>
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
            <BreadcrumbLink asChild>
              <Link href="/profile">My Profile</Link>
            </BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbPage>Account Details</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>

      <h1 className="text-3xl font-bold mb-8">Account Details</h1>

      <div className="grid gap-8 max-w-4xl mx-auto">
        <Card>
            <CardHeader>
                <CardTitle>Edit Information</CardTitle>
                <CardDescription>Click on a section to expand and edit your details.</CardDescription>
            </CardHeader>
            <CardContent>
                <Accordion type="single" collapsible className="w-full">
                    <AccordionItem value="item-1">
                        <AccordionTrigger>Personal Information</AccordionTrigger>
                        <AccordionContent>
                            <form onSubmit={handleProfileUpdate} className="space-y-4 pt-4">
                            <div className="space-y-2">
                                <Label htmlFor="name">Full Name</Label>
                                <Input
                                id="name"
                                value={user.name}
                                onChange={(e) => setUser({ ...user, name: e.target.value })}
                                />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="email">Email Address</Label>
                                <Input
                                id="email"
                                type="email"
                                value={user.email}
                                onChange={(e) => setUser({ ...user, email: e.target.value })}
                                />
                            </div>
                            <Button type="submit">Update Profile</Button>
                            </form>
                        </AccordionContent>
                    </AccordionItem>
                    <AccordionItem value="item-2">
                        <AccordionTrigger>Shipping Address</AccordionTrigger>
                        <AccordionContent>
                             <form onSubmit={handleAddressUpdate} className="space-y-4 pt-4">
                                <div>
                                    <Label htmlFor="address">Address</Label>
                                    <Input id="address" value={address.street} onChange={(e) => setAddress({...address, street: e.target.value})} />
                                    </div>
                                    <div className="grid md:grid-cols-3 gap-4">
                                    <div>
                                        <Label htmlFor="city">City</Label>
                                        <Input id="city" value={address.city} onChange={(e) => setAddress({...address, city: e.target.value})} />
                                    </div>
                                    <div>
                                        <Label htmlFor="state">State</Label>
                                        <Input id="state" value={address.state} onChange={(e) => setAddress({...address, state: e.target.value})} />
                                    </div>
                                    <div>
                                        <Label htmlFor="zip">ZIP Code</Label>
                                        <Input id="zip" value={address.zip} onChange={(e) => setAddress({...address, zip: e.target.value})} />
                                    </div>
                                </div>
                                <Button type="submit">Save Address</Button>
                            </form>
                        </AccordionContent>
                    </AccordionItem>
                    <AccordionItem value="item-3">
                        <AccordionTrigger>Change Password</AccordionTrigger>
                        <AccordionContent>
                            <form onSubmit={handlePasswordChange} className="space-y-4 pt-4">
                            <div className="space-y-2">
                                <Label htmlFor="current-password">Current Password</Label>
                                <Input id="current-password" type="password" required />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="new-password">New Password</Label>
                                <Input id="new-password" type="password" required />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="confirm-password">Confirm New Password</Label>
                                <Input id="confirm-password" type="password" required />
                            </div>
                            <Button type="submit">Change Password</Button>
                            </form>
                        </AccordionContent>
                    </AccordionItem>
                </Accordion>
            </CardContent>
        </Card>
        
        <Card>
          <CardHeader>
            <CardTitle>Saved Shipping Address</CardTitle>
            <CardDescription>This is your primary shipping address.</CardDescription>
          </CardHeader>
          <CardContent className="text-muted-foreground">
            <p className="font-semibold text-foreground">{user.name}</p>
            <p>{address.street}</p>
            <p>{address.city}, {address.state} {address.zip}</p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
