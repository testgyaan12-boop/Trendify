
"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { productsWithSingleImage as products } from "@/lib/products";
import { MoreHorizontal, ArrowUpRight, ChevronDown } from "lucide-react";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuTrigger, DropdownMenuRadioGroup, DropdownMenuRadioItem } from "@/components/ui/dropdown-menu";
import Link from "next/link";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { useState } from "react";
import { toast } from "sonner";


const initialOrders = [
  { id: "123", customer: "Liam Johnson", email: "liam@example.com", status: "Processing", total: 140.37, date: "2023-06-23" },
  { id: "124", customer: "Olivia Smith", email: "olivia@example.com", status: "Delivered", total: 89.99, date: "2023-06-24" },
  { id: "125", customer: "Noah Williams", email: "noah@example.com", status: "Shipped", total: 45.00, date: "2023-06-25" },
  { id: "126", customer: "Emma Brown", email: "emma@example.com", status: "Delivered", total: 75.50, date: "2023-06-26" },
];

type OrderStatus = "Processing" | "Shipped" | "Delivered";
const STATUSES: OrderStatus[] = ["Processing", "Shipped", "Delivered"];

const getStatusBadgeVariant = (status: OrderStatus) => {
    switch (status) {
        case "Delivered": return "secondary";
        case "Shipped": return "default";
        case "Processing": return "outline";
        default: return "default";
    }
}

export default function AdminOrdersPage() {
    const [orders, setOrders] = useState(initialOrders);

    const handleStatusChange = (orderId: string, newStatus: OrderStatus) => {
        setOrders(prevOrders => 
            prevOrders.map(order => 
                order.id === orderId ? { ...order, status: newStatus } : order
            )
        );
        toast.success(`Order #${orderId} status updated to ${newStatus}.`);
    };

    return (
         <div className="flex-grow p-4 md:p-8">
            <Card>
                <CardHeader className="flex flex-row items-center">
                    <div className="grid gap-2">
                        <CardTitle>Orders</CardTitle>
                        <CardDescription>Manage customer orders and update their status.</CardDescription>
                    </div>
                </CardHeader>
                <CardContent>
                    {/* Mobile View: Card Layout */}
                    <div className="grid gap-4 sm:hidden">
                        {orders.map((order) => (
                            <Card key={order.id}>
                                <CardHeader className="p-4">
                                    <div className="flex items-center justify-between">
                                        <div>
                                            <p className="font-semibold">{order.customer}</p>
                                            <p className="text-sm text-muted-foreground">{order.email}</p>
                                        </div>
                                         <Link href={`/orders/${order.id}`}>
                                            <Button variant="outline" size="icon"><ArrowUpRight className="h-4 w-4"/></Button>
                                        </Link>
                                    </div>
                                </CardHeader>
                                <CardContent className="p-4 pt-0 text-sm">
                                    <div className="flex justify-between items-center">
                                        <DropdownMenu>
                                            <DropdownMenuTrigger asChild>
                                                <Button variant="outline" size="sm" className="flex items-center gap-2">
                                                    <Badge className="text-xs" variant={getStatusBadgeVariant(order.status as OrderStatus)}>
                                                        {order.status}
                                                    </Badge>
                                                    <ChevronDown className="h-3 w-3 text-muted-foreground" />
                                                </Button>
                                            </DropdownMenuTrigger>
                                            <DropdownMenuContent align="start">
                                                <DropdownMenuLabel>Change status</DropdownMenuLabel>
                                                <DropdownMenuRadioGroup value={order.status} onValueChange={(newStatus) => handleStatusChange(order.id, newStatus as OrderStatus)}>
                                                    {STATUSES.map(status => (
                                                        <DropdownMenuRadioItem key={status} value={status}>{status}</DropdownMenuRadioItem>
                                                    ))}
                                                </DropdownMenuRadioGroup>
                                            </DropdownMenuContent>
                                        </DropdownMenu>

                                        <div className="text-right">
                                            <p className="font-bold">${order.total.toFixed(2)}</p>
                                            <p className="text-muted-foreground">{order.date}</p>
                                        </div>
                                    </div>
                                </CardContent>
                            </Card>
                        ))}
                    </div>

                     {/* Desktop View: Table Layout */}
                     <Table className="hidden sm:table">
                        <TableHeader>
                            <TableRow>
                                <TableHead>Customer</TableHead>
                                <TableHead className="hidden sm:table-cell">Status</TableHead>
                                <TableHead className="hidden md:table-cell">Date</TableHead>
                                <TableHead className="text-right">Amount</TableHead>
                                <TableHead><span className="sr-only">Actions</span></TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                           {orders.map(order => (
                             <TableRow key={order.id}>
                                <TableCell>
                                    <div className="font-medium">{order.customer}</div>
                                    <div className="hidden text-sm text-muted-foreground md:inline">{order.email}</div>
                                </TableCell>
                                <TableCell className="hidden sm:table-cell">
                                    <DropdownMenu>
                                        <DropdownMenuTrigger asChild>
                                            <Button variant="outline" size="sm" className="flex items-center gap-2">
                                                <Badge className="text-xs" variant={getStatusBadgeVariant(order.status as OrderStatus)}>
                                                    {order.status}
                                                </Badge>
                                                <ChevronDown className="h-3 w-3 text-muted-foreground" />
                                            </Button>
                                        </DropdownMenuTrigger>
                                        <DropdownMenuContent align="start">
                                            <DropdownMenuLabel>Change status</DropdownMenuLabel>
                                            <DropdownMenuRadioGroup value={order.status} onValueChange={(newStatus) => handleStatusChange(order.id, newStatus as OrderStatus)}>
                                                {STATUSES.map(status => (
                                                    <DropdownMenuRadioItem key={status} value={status}>{status}</DropdownMenuRadioItem>
                                                ))}
                                            </DropdownMenuRadioGroup>
                                        </DropdownMenuContent>
                                    </DropdownMenu>
                                </TableCell>
                                 <TableCell className="hidden md:table-cell">{order.date}</TableCell>
                                <TableCell className="text-right">${order.total.toFixed(2)}</TableCell>
                                <TableCell className="text-right">
                                    <Link href={`/orders/${order.id}`}>
                                        <Button variant="ghost" size="icon"><ArrowUpRight className="h-4 w-4"/></Button>
                                    </Link>
                                </TableCell>
                             </TableRow>
                           ))}
                        </TableBody>
                    </Table>
                </CardContent>
            </Card>
        </div>
    )
}
