
"use client";

import { useState, useEffect, useTransition } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardDescription } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Separator } from "@/components/ui/separator";
import Image from "next/image";
import { productsWithSingleImage } from "@/lib/products";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { Loader2 } from "lucide-react";

// Dummy data for orders
const allOrders = [
  {
    id: "123",
    date: new Date(), // Today
    status: "Processing",
    total: 140.37,
    items: [
      { ...productsWithSingleImage[0], quantity: 1, size: 'M' },
      { ...productsWithSingleImage[2], quantity: 2, size: '4T' },
    ],
  },
  {
    id: "124",
    date: new Date(new Date().setMonth(new Date().getMonth() - 1)), // Last month
    status: "Delivered",
    total: 89.99,
    items: [{ ...productsWithSingleImage[1], quantity: 1, size: 'S' }],
  },
    {
    id: "125",
    date: new Date(new Date().setDate(new Date().getDate() - 5)), // 5 days ago
    status: "Shipped",
    total: 45.00,
    items: [{ ...productsWithSingleImage[3], quantity: 1, size: 'L' }],
  },
  {
    id: "126",
    date: new Date(new Date().setMonth(new Date().getMonth() - 2)), // Two months ago
    status: "Delivered",
    total: 75.50,
    items: [{ ...productsWithSingleImage[4], quantity: 1, size: 'M' }],
  },
];

const OrderList = ({ orders }: { orders: typeof allOrders}) => {
    if (orders.length === 0) {
        return (
            <div className="text-center py-12">
                <p className="text-xl text-muted-foreground">You have no orders in this period.</p>
            </div>
        )
    }
    return (
        <div className="space-y-6">
            {orders.map(order => (
                <Card key={order.id} className="overflow-hidden">
                    <CardHeader className="flex flex-col md:flex-row md:justify-between md:items-center p-4 bg-secondary/50 border-b">
                        <div className="grid gap-1.5 text-sm">
                            <div className="flex items-center gap-2">
                                <span className="font-semibold">Order ID:</span>
                                <span className="text-muted-foreground">#{order.id}</span>
                            </div>
                             <div className="flex items-center gap-2">
                                <span className="font-semibold">Date:</span>
                                <span className="text-muted-foreground">{new Date(order.date).toLocaleDateString()}</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <span className="font-semibold">Status:</span>
                                <span className="font-medium text-primary">{order.status}</span>
                            </div>
                             <div className="flex items-center gap-2">
                                <span className="font-semibold">Total:</span>
                                <span className="font-bold">${order.total.toFixed(2)}</span>
                            </div>
                        </div>
                        <Button asChild variant="outline" size="sm" className="mt-4 md:mt-0">
                            <Link href={`/orders/${order.id}`}>View Order</Link>
                        </Button>
                    </CardHeader>
                    <CardContent className="p-4">
                        <div className="space-y-4">
                            {order.items.map(item => (
                                <div key={item.id} className="flex items-center gap-4">
                                     <div className="relative w-16 h-16 rounded-md overflow-hidden flex-shrink-0">
                                        <Image src={item.image} alt={item.name} fill className="object-cover" />
                                    </div>
                                    <div className="flex-grow">
                                        <Link href={`/products/${item.id}`} className="font-semibold hover:underline">{item.name}</Link>
                                        <p className="text-sm text-muted-foreground">Qty: {item.quantity}</p>
                                    </div>
                                    <p className="font-semibold text-sm">${(item.price * item.quantity).toFixed(2)}</p>
                                </div>
                            ))}
                        </div>
                    </CardContent>
                </Card>
            ))}
        </div>
    );
}

export default function OrdersPage() {
    const [orders] = useState(allOrders);
    const [isPending, startTransition] = useTransition();
    const [activeTab, setActiveTab] = useState("this-month");

    const thisMonthOrders = orders.filter(order => {
        const orderDate = new Date(order.date);
        const today = new Date();
        return orderDate.getMonth() === today.getMonth() && orderDate.getFullYear() === today.getFullYear();
    });

    const handleTabChange = (value: string) => {
        startTransition(() => {
            // Simulate a network request
            setTimeout(() => {
                setActiveTab(value);
            }, 500);
        });
    };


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
                    <BreadcrumbPage>My Orders</BreadcrumbPage>
                </BreadcrumbItem>
            </BreadcrumbList>
        </Breadcrumb>
      <h1 className="text-3xl font-bold mb-8">My Orders</h1>
      
      <Tabs defaultValue="this-month" onValueChange={handleTabChange}>
        <TabsList className="grid w-full grid-cols-2 md:w-[400px]">
          <TabsTrigger value="this-month">This Month</TabsTrigger>
          <TabsTrigger value="all-orders">All Orders</TabsTrigger>
        </TabsList>
        <div className="mt-4">
             {isPending ? (
                <div className="flex justify-center items-center py-12">
                    <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
                </div>
            ) : (
                <>
                <TabsContent value="this-month" forceMount={activeTab === 'this-month' ? undefined : true} hidden={activeTab !== 'this-month'}>
                    <OrderList orders={thisMonthOrders} />
                </TabsContent>
                <TabsContent value="all-orders" forceMount={activeTab === 'all-orders' ? undefined : true} hidden={activeTab !== 'all-orders'}>
                    <OrderList orders={orders} />
                </TabsContent>
                </>
            )}
        </div>
      </Tabs>
    </div>
  );
}
