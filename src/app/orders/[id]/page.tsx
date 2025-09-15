
"use client";

import {
    Breadcrumb,
    BreadcrumbItem,
    BreadcrumbLink,
    BreadcrumbList,
    BreadcrumbPage,
    BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { productsWithSingleImage as products } from "@/lib/products";
import { Download, Loader2, Truck } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import jsPDF from "jspdf";
import "jspdf-autotable";
import { useEffect, useState } from "react";

// Extend jsPDF with autoTable
interface jsPDFWithAutoTable extends jsPDF {
    autoTable: (options: any) => jsPDF;
}

// This is a dummy order object. In a real application, you would fetch this from your database.
const getOrderDetails = (orderId: string) => {
    // This is a dummy data structure.
    // In a real app, you'd fetch this based on the ID.
    const allOrders = [
        {
            id: "123",
            date: new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' }),
            status: "Processing",
            shippingAddress: { name: "John Doe", address: "123 Main St, Anytown, CA 12345", email: "john.doe@example.com", phone: "555-123-4567" },
            items: [ { ...products[0], quantity: 1, size: 'M' }, { ...products[2], quantity: 2, size: '4T' } ],
            subtotal: 129.97, shipping: 0, taxes: 10.40, total: 140.37,
        },
        {
            id: "124",
            date: new Date(new Date().setMonth(new Date().getMonth() - 1)).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' }),
            status: "Delivered",
            shippingAddress: { name: "John Doe", address: "123 Main St, Anytown, CA 12345", email: "john.doe@example.com", phone: "555-123-4567" },
            items: [{ ...products[1], quantity: 1, size: 'S' }],
            subtotal: 89.99, shipping: 0, taxes: 7.20, total: 97.19,
        },
        {
            id: "125",
            date: new Date(new Date().setDate(new Date().getDate() - 5)).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' }),
            status: "Shipped",
            shippingAddress: { name: "John Doe", address: "123 Main St, Anytown, CA 12345", email: "john.doe@example.com", phone: "555-123-4567" },
            items: [{ ...products[3], quantity: 1, size: 'L' }],
            subtotal: 45.00, shipping: 0, taxes: 3.60, total: 48.60,
        },
        {
            id: "126",
            date: new Date(new Date().setMonth(new Date().getMonth() - 2)).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' }),
            status: "Delivered",
            shippingAddress: { name: "John Doe", address: "123 Main St, Anytown, CA 12345", email: "john.doe@example.com", phone: "555-123-4567" },
            items: [{ ...products[4], quantity: 1, size: 'M' }],
            subtotal: 75.50, shipping: 0, taxes: 6.04, total: 81.54,
        },
    ];
    return allOrders.find(o => o.id === orderId) || null;
}

type Order = NonNullable<ReturnType<typeof getOrderDetails>>;


export default function OrderPage({ params }: { params: { id: string } }) {
    const [order, setOrder] = useState<Order | null>(null);
    
    useEffect(() => {
        const id = Array.isArray(params.id) ? params.id[0] : params.id;
        if(id) {
            const orderDetails = getOrderDetails(id);
            setOrder(orderDetails);
        }
    }, [params.id]);


    const handleDownloadInvoice = () => {
        if (!order) return;
        const doc = new jsPDF() as jsPDFWithAutoTable;
        const pageHeight = doc.internal.pageSize.height || doc.internal.pageSize.getHeight();
        const pageWidth = doc.internal.pageSize.width || doc.internal.pageSize.getWidth();

        // Header
        doc.setFontSize(22);
        doc.setFont('helvetica', 'bold');
        doc.text("Vogue Vault", 14, 20);
        doc.setFontSize(10);
        doc.setFont('helvetica', 'normal');
        doc.text("123 Fashion Ave, Style City, 90210", 14, 26);
        doc.text("contact@voguevault.com | (555) 555-5555", 14, 31);
        
        doc.setFontSize(18);
        doc.setFont('helvetica', 'bold');
        doc.text("Invoice", pageWidth - 14, 20, { align: 'right' });
        doc.setFontSize(12);
        doc.setFont('helvetica', 'normal');
        doc.text(`Order #${order.id}`, pageWidth - 14, 28, { align: 'right' });
        doc.text(`Date: ${order.date}`, pageWidth - 14, 34, { align: 'right' });


        // Customer Details
        doc.setLineWidth(0.5);
        doc.line(14, 42, pageWidth - 14, 42);

        doc.setFontSize(12);
        doc.setFont('helvetica', 'bold');
        doc.text("Bill To:", 14, 50);
        doc.setFont('helvetica', 'normal');
        doc.text(order.shippingAddress.name, 14, 56);
        doc.text(order.shippingAddress.address, 14, 62);
        doc.text(order.shippingAddress.email, 14, 68);
        doc.text(order.shippingAddress.phone, 14, 74);
        
        doc.line(14, 82, pageWidth - 14, 82);

        // Items Table
        const tableColumn = ["Product", "Size", "Quantity", "Unit Price", "Total"];
        const tableRows: (string | number)[][] = [];

        order.items.forEach(item => {
            const itemData = [
                item.name,
                item.size,
                item.quantity,
                `₹${item.price.toFixed(2)}`,
                `₹${(item.price * item.quantity).toFixed(2)}`
            ];
            tableRows.push(itemData);
        });

        doc.autoTable({
            startY: 90,
            head: [tableColumn],
            body: tableRows,
            theme: 'striped',
            headStyles: { fillColor: [34, 34, 34] }, // Dark grey for header
        });

        // Totals Section
        const finalY = (doc as any).lastAutoTable.finalY || 100;
        const totalsX = pageWidth - 14;
        
        doc.setFontSize(12);
        doc.text(`Subtotal:`, totalsX - 30, finalY + 10, { align: 'left' });
        doc.text(`₹${order.subtotal.toFixed(2)}`, totalsX, finalY + 10, { align: 'right' });

        doc.text(`Shipping:`, totalsX - 30, finalY + 16, { align: 'left' });
        doc.text(`₹${order.shipping.toFixed(2)}`, totalsX, finalY + 16, { align: 'right' });
        
        doc.text(`Taxes:`, totalsX - 30, finalY + 22, { align: 'left' });
        doc.text(`₹${order.taxes.toFixed(2)}`, totalsX, finalY + 22, { align: 'right' });
        
        doc.setLineWidth(0.2);
        doc.line(totalsX - 40, finalY + 26, totalsX, finalY + 26);

        doc.setFontSize(14);
        doc.setFont("helvetica", "bold");
        doc.text(`Total:`, totalsX - 30, finalY + 34, { align: 'left' });
        doc.text(`₹${order.total.toFixed(2)}`, totalsX, finalY + 34, { align: 'right' });
        
        // Footer
        const footerY = pageHeight - 20;
        doc.setLineWidth(0.5);
        doc.line(14, footerY, pageWidth - 14, footerY);
        doc.setFontSize(10);
        doc.setFont('helvetica', 'normal');
        doc.text("Thank you for your business!", pageWidth / 2, footerY + 10, { align: 'center' });


        doc.save(`invoice_${order.id}.pdf`);
    }

    if (!order) {
        return (
            <div className="flex items-center justify-center h-[50vh]">
                <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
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
                            <Link href="/orders">Orders</Link>
                        </BreadcrumbLink>
                    </BreadcrumbItem>
                    <BreadcrumbSeparator />
                    <BreadcrumbItem>
                        <BreadcrumbPage>Order #{order.id}</BreadcrumbPage>
                    </BreadcrumbItem>
                </BreadcrumbList>
            </Breadcrumb>

            <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6 gap-4">
                <div>
                    <h1 className="text-3xl font-bold">Order #{order.id}</h1>
                    <p className="text-muted-foreground mt-1">
                        Placed on {order.date}
                    </p>
                </div>
                 <div className="flex gap-2 w-full md:w-auto">
                    <Button variant="outline" onClick={handleDownloadInvoice} className="w-1/2 md:w-auto">
                        <Download className="mr-2 h-4 w-4" />
                        Download Invoice
                    </Button>
                    <Button asChild className="w-1/2 md:w-auto">
                        <Link href="/products">Continue Shopping</Link>
                    </Button>
                </div>
            </div>

            <div className="grid md:grid-cols-3 gap-8 items-start">
                <div className="md:col-span-2">
                    <Card>
                        <CardHeader>
                            <CardTitle>Order Summary</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="space-y-6">
                                {order.items.map(item => (
                                    <div key={item.id} className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
                                        <div className="relative w-20 h-20 sm:w-24 sm:h-24 rounded-md overflow-hidden flex-shrink-0">
                                            <Image src={item.image} alt={item.name} fill className="object-cover" />
                                        </div>
                                        <div className="flex-grow flex flex-col sm:flex-row sm:items-center sm:justify-between w-full">
                                            <div className="flex-grow">
                                                <Link href={`/products/${item.id}`} className="font-semibold text-lg hover:underline">{item.name}</Link>
                                                <p className="text-sm text-muted-foreground">Size: {item.size}</p>
                                                <p className="text-sm text-muted-foreground">Qty: {item.quantity}</p>
                                            </div>
                                            <p className="font-bold text-lg mt-2 sm:mt-0">₹{(item.price * item.quantity).toFixed(2)}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </CardContent>
                    </Card>
                </div>

                <div className="md:col-span-1 space-y-8">
                     <Card>
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2">
                                <Truck className="h-5 w-5"/>
                                Shipping Status
                            </CardTitle>
                        </CardHeader>
                        <CardContent>
                           <p className="font-semibold text-primary">{order.status}</p>
                           <p className="text-sm text-muted-foreground mt-1">Your order is being prepared for shipment.</p>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader>
                            <CardTitle>Order Total</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-2">
                             <div className="flex justify-between">
                                <span>Subtotal</span>
                                <span>₹{order.subtotal.toFixed(2)}</span>
                            </div>
                            <div className="flex justify-between">
                                <span>Shipping</span>
                                <span>₹{order.shipping.toFixed(2)}</span>
                            </div>
                            <div className="flex justify-between text-muted-foreground">
                                <span>Taxes</span>
                                <span>₹{order.taxes.toFixed(2)}</span>
                            </div>
                        </CardContent>
                        <CardFooter className="flex justify-between font-bold text-lg border-t pt-4 mt-4">
                             <span>Total</span>
                            <span>₹{order.total.toFixed(2)}</span>
                        </CardFooter>
                    </Card>

                    <Card>
                        <CardHeader>
                            <CardTitle>Shipping Address</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <p>{order.shippingAddress.name}</p>
                            <p className="text-muted-foreground">{order.shippingAddress.address}</p>
                        </CardContent>
                    </Card>

                </div>
            </div>

        </div>
    );
}
