
"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { productsWithSingleImage as products } from "@/lib/products";
import { MoreHorizontal, ArrowUpRight, ChevronDown, Copy, Search, Loader2 } from "lucide-react";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuTrigger, DropdownMenuRadioGroup, DropdownMenuRadioItem } from "@/components/ui/dropdown-menu";
import Link from "next/link";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { useState, useMemo, useTransition, ReactNode } from "react";
import { toast } from "sonner";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";


const initialOrders = [
  { id: "123", customer: "Liam Johnson", email: "liam@example.com", status: "Processing", total: 140.37, date: "2023-06-23" },
  { id: "124", customer: "Olivia Smith", email: "olivia@example.com", status: "Delivered", total: 89.99, date: "2023-06-24" },
  { id: "125", customer: "Noah Williams", email: "noah@example.com", status: "Shipped", total: 45.00, date: "2023-06-25" },
  { id: "126", customer: "Emma Brown", email: "emma@example.com", status: "Delivered", total: 75.50, date: "2023-06-26" },
  // Add some orders for the current month for testing
  { id: "127", customer: "Sophia Garcia", email: "sophia@example.com", status: "Processing", total: 210.00, date: new Date().toISOString().split('T')[0] },
  { id: "128", customer: "James Miller", email: "james@example.com", status: "Shipped", total: 55.20, date: new Date(new Date().setDate(new Date().getDate() - 2)).toISOString().split('T')[0] },
];

type OrderStatus = "Processing" | "Shipped" | "Delivered";
const STATUSES: OrderStatus[] = ["Processing", "Shipped", "Delivered"];

type Order = typeof initialOrders[0];

const getStatusBadgeVariant = (status: OrderStatus) => {
    switch (status) {
        case "Delivered": return "secondary";
        case "Shipped": return "default";
        case "Processing": return "outline";
        default: return "default";
    }
}

const StatusChangeDialog = ({
    trigger,
    order,
    newStatus,
    onConfirm
}: {
    trigger: ReactNode,
    order: Order,
    newStatus: OrderStatus,
    onConfirm: () => void
}) => {
    return (
        <AlertDialog>
            <AlertDialogTrigger asChild>{trigger}</AlertDialogTrigger>
            <AlertDialogContent>
                <AlertDialogHeader>
                    <AlertDialogTitle>Confirm Status Change</AlertDialogTitle>
                    <AlertDialogDescription>
                        Are you sure you want to change the status for order #{order.id} from <span className="font-semibold">{order.status}</span> to <span className="font-semibold">{newStatus}</span>?
                    </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                    <AlertDialogCancel>Cancel</AlertDialogCancel>
                    <AlertDialogAction onClick={onConfirm}>Confirm</AlertDialogAction>
                </AlertDialogFooter>
            </AlertDialogContent>
        </AlertDialog>
    );
};

const OrderList = ({ orders, onStatusChange, onCopy }: { 
    orders: typeof initialOrders, 
    onStatusChange: (orderId: string, newStatus: OrderStatus) => void,
    onCopy: (id: string) => void
}) => {
    const [statusChangeInfo, setStatusChangeInfo] = useState<{ order: Order, newStatus: OrderStatus} | null>(null);

    const handleValueChange = (order: Order, newStatus: OrderStatus) => {
        setStatusChangeInfo({ order, newStatus });
    };
    
    const confirmStatusChange = () => {
        if(statusChangeInfo) {
            onStatusChange(statusChangeInfo.order.id, statusChangeInfo.newStatus);
            setStatusChangeInfo(null);
        }
    }


    if (orders.length === 0) {
        return (
            <div className="text-center py-12">
                <p className="text-xl text-muted-foreground">No matching orders found.</p>
            </div>
        )
    }

    const renderStatusDropdown = (order: Order) => (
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
                 <DropdownMenuRadioGroup 
                    value={order.status} 
                    onValueChange={(newStatus) => handleValueChange(order, newStatus as OrderStatus)}
                >
                    {STATUSES.map(status => (
                        <DropdownMenuRadioItem key={status} value={status} onSelect={(e) => e.preventDefault()}>
                            {status}
                        </DropdownMenuRadioItem>
                    ))}
                </DropdownMenuRadioGroup>
            </DropdownMenuContent>
        </DropdownMenu>
    );


    return (
        <>
            {/* Mobile View: Card Layout */}
            <div className="grid gap-4 sm:hidden">
                {orders.map((order) => (
                    <Card key={order.id}>
                        <CardHeader className="p-4 flex flex-col gap-2">
                             <div className="flex items-center justify-between">
                                <div>
                                    <p className="font-semibold">{order.customer}</p>
                                    <p className="text-sm text-muted-foreground">{order.email}</p>
                                </div>
                                 <Link href={`/orders/${order.id}`}>
                                    <Button variant="outline" size="icon"><ArrowUpRight className="h-4 w-4"/></Button>
                                </Link>
                            </div>
                            <div className="flex items-center gap-2 text-sm text-muted-foreground">
                                <span>#{order.id}</span>
                                <Button variant="ghost" size="icon" className="h-6 w-6" onClick={() => onCopy(order.id)}>
                                    <Copy className="h-3 w-3" />
                                </Button>
                            </div>
                        </CardHeader>
                        <CardContent className="p-4 pt-0 text-sm">
                            <div className="flex justify-between items-center">
                               {renderStatusDropdown(order)}
                                <div className="text-right">
                                    <p className="font-bold">₹{order.total.toFixed(2)}</p>
                                    <p className="text-muted-foreground">{new Date(order.date).toLocaleDateString()}</p>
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
                           {renderStatusDropdown(order)}
                        </TableCell>
                         <TableCell className="hidden md:table-cell">{new Date(order.date).toLocaleDateString()}</TableCell>
                        <TableCell className="text-right">₹{order.total.toFixed(2)}</TableCell>
                        <TableCell className="text-right">
                            <Link href={`/orders/${order.id}`}>
                                <Button variant="ghost" size="icon"><ArrowUpRight className="h-4 w-4"/></Button>
                            </Link>
                        </TableCell>
                     </TableRow>
                   ))}
                </TableBody>
            </Table>
            {statusChangeInfo && (
                <AlertDialog open onOpenChange={() => setStatusChangeInfo(null)}>
                    <AlertDialogContent>
                        <AlertDialogHeader>
                            <AlertDialogTitle>Confirm Status Change</AlertDialogTitle>
                            <AlertDialogDescription>
                                Are you sure you want to change the status for order #{statusChangeInfo.order.id} from <span className="font-semibold">{statusChangeInfo.order.status}</span> to <span className="font-semibold">{statusChangeInfo.newStatus}</span>?
                            </AlertDialogDescription>
                        </AlertDialogHeader>
                        <AlertDialogFooter>
                            <AlertDialogCancel>Cancel</AlertDialogCancel>
                            <AlertDialogAction onClick={confirmStatusChange}>Confirm</AlertDialogAction>
                        </AlertDialogFooter>
                    </AlertDialogContent>
                </AlertDialog>
            )}
        </>
    );
}

export default function AdminOrdersPage() {
    const [orders, setOrders] = useState(initialOrders);
    const [searchQuery, setSearchQuery] = useState("");
    const [isPending, startTransition] = useTransition();
    const [activeTab, setActiveTab] = useState("this-month");

    const handleTabChange = (value: string) => {
        startTransition(() => {
            setActiveTab(value);
        });
    };

    const filteredOrders = useMemo(() => {
        return orders.filter(order =>
            order.customer.toLowerCase().includes(searchQuery.toLowerCase()) ||
            order.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
            order.id.includes(searchQuery)
        );
    }, [orders, searchQuery]);

    const thisMonthOrders = useMemo(() => {
        return filteredOrders.filter(order => {
            const orderDate = new Date(order.date);
            const today = new Date();
            return orderDate.getMonth() === today.getMonth() && orderDate.getFullYear() === today.getFullYear();
        });
    }, [filteredOrders]);


    const handleStatusChange = (orderId: string, newStatus: OrderStatus) => {
        setOrders(prevOrders => 
            prevOrders.map(order => 
                order.id === orderId ? { ...order, status: newStatus } : order
            )
        );
        toast.success(`Order #${orderId} status updated to ${newStatus}.`);
    };
    
    const handleCopy = (id: string) => {
        navigator.clipboard.writeText(id);
        toast.success(`Order ID #${id} copied to clipboard!`);
    }

    return (
         <div className="flex-grow p-4 md:p-8">
            <Tabs defaultValue="this-month" value={activeTab} onValueChange={handleTabChange}>
                <Card>
                    <CardHeader>
                        <CardTitle>Orders</CardTitle>
                        <CardDescription>Manage customer orders and update their status.</CardDescription>
                        <div className="flex flex-col sm:flex-row gap-4 mt-4">
                            <div className="relative flex-grow">
                                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                                <Input
                                    placeholder="Search by customer, email, or order ID..."
                                    className="pl-9 w-full"
                                    value={searchQuery}
                                    onChange={(e) => setSearchQuery(e.target.value)}
                                />
                            </div>
                            <TabsList className="grid w-full grid-cols-2 sm:w-auto">
                                <TabsTrigger value="this-month">This Month</TabsTrigger>
                                <TabsTrigger value="all-orders">All Orders</TabsTrigger>
                            </TabsList>
                        </div>
                    </CardHeader>
                    <CardContent>
                        {isPending ? (
                            <div className="flex justify-center items-center py-12">
                                <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
                            </div>
                        ) : (
                            <>
                                <TabsContent value="this-month">
                                    <OrderList orders={thisMonthOrders} onStatusChange={handleStatusChange} onCopy={handleCopy} />
                                </TabsContent>
                                <TabsContent value="all-orders">
                                    <OrderList orders={filteredOrders} onStatusChange={handleStatusChange} onCopy={handleCopy} />
                                </TabsContent>
                            </>
                        )}
                    </CardContent>
                </Card>
            </Tabs>
        </div>
    )
}

    