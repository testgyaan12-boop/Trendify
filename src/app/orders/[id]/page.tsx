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
import { Separator } from "@/components/ui/separator";
import { productsWithSingleImage as products } from "@/lib/products";
import { CheckCircle, Truck } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

// This is a dummy order object. In a real application, you would fetch this from your database.
const getOrderDetails = (orderId: string) => {
    return {
        id: orderId,
        date: new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' }),
        status: "Processing",
        shippingAddress: {
            name: "John Doe",
            address: "123 Main St, Anytown, CA 12345",
        },
        items: [
            { ...products[0], quantity: 1, size: 'M' },
            { ...products[2], quantity: 2, size: '4T' },
        ],
        subtotal: 129.97,
        shipping: 0,
        taxes: 10.40,
        total: 140.37,
    }
}


export default function OrderPage({ params }: { params: { id: string } }) {
    const order = getOrderDetails(params.id);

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

            <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6">
                <div>
                    <h1 className="text-3xl font-bold">Order #{order.id}</h1>
                    <p className="text-muted-foreground mt-1">
                        Placed on {order.date}
                    </p>
                </div>
                <Button asChild variant="outline" className="mt-4 md:mt-0">
                    <Link href="/products">Continue Shopping</Link>
                </Button>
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
                                            <p className="font-bold text-lg mt-2 sm:mt-0">${(item.price * item.quantity).toFixed(2)}</p>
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
                                <span>${order.subtotal.toFixed(2)}</span>
                            </div>
                            <div className="flex justify-between">
                                <span>Shipping</span>
                                <span>${order.shipping.toFixed(2)}</span>
                            </div>
                            <div className="flex justify-between text-muted-foreground">
                                <span>Taxes</span>
                                <span>${order.taxes.toFixed(2)}</span>
                            </div>
                        </CardContent>
                        <CardFooter className="flex justify-between font-bold text-lg border-t pt-4 mt-4">
                             <span>Total</span>
                            <span>${order.total.toFixed(2)}</span>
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
