
"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { productsWithSingleImage, Product } from "@/lib/products";
import Image from "next/image";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { MoreHorizontal, PlusCircle, ChevronDown } from "lucide-react";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuTrigger, DropdownMenuRadioGroup, DropdownMenuRadioItem } from "@/components/ui/dropdown-menu";
import { Badge } from "@/components/ui/badge";
import Link from "next/link";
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
import { toast } from "sonner";
import { useState, ReactNode } from "react";

type ProductStatus = "Live" | "Draft";
const STATUSES: ProductStatus[] = ["Live", "Draft"];
type ProductAvailability = "In Stock" | "Out of Stock";
const AVAILABILITIES: ProductAvailability[] = ["In Stock", "Out of Stock"];

const ProductRowActions = ({ product, onDelete }: { product: Product, onDelete: (productId: number) => void}) => {

    const handleDelete = () => {
        onDelete(product.id);
        toast.success(`Product "${product.name}" has been deleted.`);
    }

    return (
        <AlertDialog>
            <DropdownMenu>
            <DropdownMenuTrigger asChild>
                <Button aria-haspopup="true" size="icon" variant="ghost">
                <MoreHorizontal className="h-4 w-4" />
                <span className="sr-only">Toggle menu</span>
                </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
                <DropdownMenuLabel>Actions</DropdownMenuLabel>
                <DropdownMenuItem asChild>
                    <Link href={`/admin/products/edit/${product.id}`}>Edit</Link>
                </DropdownMenuItem>
                 <AlertDialogTrigger asChild>
                    <DropdownMenuItem onSelect={(e) => e.preventDefault()} className="text-destructive focus:text-destructive-foreground focus:bg-destructive">
                        Delete
                    </DropdownMenuItem>
                </AlertDialogTrigger>
            </DropdownMenuContent>
            </DropdownMenu>
            <AlertDialogContent>
                <AlertDialogHeader>
                <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
                <AlertDialogDescription>
                    This action cannot be undone. This will permanently delete the product
                    <span className="font-semibold"> {product.name}</span>.
                </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                <AlertDialogCancel>Cancel</AlertDialogCancel>
                <AlertDialogAction onClick={handleDelete} className="bg-destructive hover:bg-destructive/90">Delete</AlertDialogAction>
                </AlertDialogFooter>
            </AlertDialogContent>
        </AlertDialog>
    );
}

const getStatusBadgeVariant = (status: ProductStatus) => status === 'Live' ? 'default' : 'secondary';
const getAvailabilityBadgeVariant = (availability: ProductAvailability) => availability === 'In Stock' ? 'secondary' : 'outline';


export default function AdminProductsPage() {
     const [productList, setProductList] = useState(productsWithSingleImage);
     const [changeInfo, setChangeInfo] = useState<{
        product: Product,
        type: 'status' | 'availability',
        newValue: ProductStatus | ProductAvailability
     } | null>(null);

     const handleValueChange = (product: Product, type: 'status' | 'availability', newValue: any) => {
        setChangeInfo({ product, type, newValue });
     }

     const confirmChange = () => {
        if (!changeInfo) return;

        setProductList(prev => prev.map(p => {
            if (p.id === changeInfo.product.id) {
                return { ...p, [changeInfo.type]: changeInfo.newValue };
            }
            return p;
        }));

        toast.success(`Product "${changeInfo.product.name}" ${changeInfo.type} updated to ${changeInfo.newValue}.`);
        setChangeInfo(null);
     }

     const handleDelete = (productId: number) => {
        setProductList(prev => prev.filter(p => p.id !== productId));
     }

    const renderStatusDropdown = (product: Product) => (
         <DropdownMenu>
            <DropdownMenuTrigger asChild>
                <Button variant="outline" size="sm" className="flex items-center gap-2 text-xs h-7">
                    <Badge className="text-[10px] px-1.5 py-0" variant={getStatusBadgeVariant(product.status as ProductStatus)}>
                        {product.status}
                    </Badge>
                    <ChevronDown className="h-3 w-3 text-muted-foreground" />
                </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="start">
                <DropdownMenuLabel>Change status</DropdownMenuLabel>
                 <DropdownMenuRadioGroup 
                    value={product.status} 
                    onValueChange={(newStatus) => handleValueChange(product, 'status', newStatus as ProductStatus)}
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

    const renderAvailabilityDropdown = (product: Product) => (
         <DropdownMenu>
            <DropdownMenuTrigger asChild>
                <Button variant="outline" size="sm" className="flex items-center gap-2 text-xs h-7">
                    <Badge className="text-[10px] px-1.5 py-0 whitespace-nowrap" variant={getAvailabilityBadgeVariant(product.availability as ProductAvailability)}>
                        {product.availability}
                    </Badge>
                    <ChevronDown className="h-3 w-3 text-muted-foreground" />
                </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="start">
                <DropdownMenuLabel>Change availability</DropdownMenuLabel>
                 <DropdownMenuRadioGroup 
                    value={product.availability} 
                    onValueChange={(newAvailability) => handleValueChange(product, 'availability', newAvailability as ProductAvailability)}
                >
                    {AVAILABILITIES.map(availability => (
                        <DropdownMenuRadioItem key={availability} value={availability} onSelect={(e) => e.preventDefault()}>
                            {availability}
                        </DropdownMenuRadioItem>
                    ))}
                </DropdownMenuRadioGroup>
            </DropdownMenuContent>
        </DropdownMenu>
    );


    return (
        <div className="flex-grow p-4 md:p-8">
            <Card>
                <CardHeader className="flex flex-row items-center">
                    <div className="grid gap-2">
                        <CardTitle>Products</CardTitle>
                        <CardDescription>Manage your products and view their sales performance.</CardDescription>
                    </div>
                     <Button asChild size="sm" className="ml-auto gap-1">
                        <Link href="/admin/products/new">
                            <PlusCircle className="h-3.5 w-3.5" />
                            <span className="sr-only sm:not-sr-only sm:whitespace-nowrap">Add Product</span>
                        </Link>
                    </Button>
                </CardHeader>
                <CardContent>
                     {/* Mobile View: Card Layout */}
                    <div className="grid grid-cols-1 gap-4 sm:hidden">
                        {productList.map(product => (
                            <Card key={product.id} className="overflow-hidden">
                                <CardContent className="p-4 flex flex-col gap-4">
                                    <div className="flex items-start gap-4">
                                        <div className="relative w-28 h-28 flex-shrink-0">
                                            <Image
                                                alt={product.name}
                                                className="aspect-square rounded-md object-cover"
                                                fill
                                                src={product.image}
                                            />
                                        </div>
                                        <div className="flex-grow">
                                            <div className="flex justify-between items-start">
                                                <div className="flex-grow">
                                                    <p className="font-semibold text-base">{product.name}</p>
                                                    <p className="text-sm font-bold mt-1">₹{product.price.toFixed(2)}</p>
                                                </div>
                                                <ProductRowActions product={product} onDelete={handleDelete} />
                                            </div>
                                            <div className="flex items-center gap-2 mt-2">
                                                {renderStatusDropdown(product)}
                                                {renderAvailabilityDropdown(product)}
                                            </div>
                                        </div>
                                    </div>
                                    <div>
                                         <p className="text-sm text-muted-foreground line-clamp-2">{product.description}</p>
                                    </div>
                                </CardContent>
                            </Card>
                        ))}
                    </div>

                    {/* Desktop View: Table Layout */}
                     <Table className="hidden sm:table">
                        <TableHeader>
                            <TableRow>
                            <TableHead className="w-[100px]">
                                <span className="sr-only">Image</span>
                            </TableHead>
                            <TableHead>Name</TableHead>
                            <TableHead>Status</TableHead>
                            <TableHead>Availability</TableHead>
                            <TableHead>Price</TableHead>
                            <TableHead>
                                <span className="sr-only">Actions</span>
                            </TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {productList.map(product => (
                                <TableRow key={product.id}>
                                    <TableCell>
                                        <Image
                                        alt={product.name}
                                        className="aspect-square rounded-md object-cover"
                                        height="64"
                                        src={product.image}
                                        width="64"
                                        />
                                    </TableCell>
                                    <TableCell className="font-medium">{product.name}</TableCell>
                                    <TableCell>
                                        {renderStatusDropdown(product)}
                                    </TableCell>
                                     <TableCell>
                                        {renderAvailabilityDropdown(product)}
                                    </TableCell>
                                    <TableCell>₹{product.price.toFixed(2)}</TableCell>
                                    <TableCell>
                                        <ProductRowActions product={product} onDelete={handleDelete} />
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </CardContent>
            </Card>

            {changeInfo && (
                <AlertDialog open onOpenChange={() => setChangeInfo(null)}>
                    <AlertDialogContent>
                        <AlertDialogHeader>
                            <AlertDialogTitle>Confirm Change</AlertDialogTitle>
                            <AlertDialogDescription>
                                Are you sure you want to change the {changeInfo.type} for product <span className="font-semibold">{changeInfo.product.name}</span> to <span className="font-semibold">{changeInfo.newValue}</span>?
                            </AlertDialogDescription>
                        </AlertDialogHeader>
                        <AlertDialogFooter>
                            <AlertDialogCancel>Cancel</AlertDialogCancel>
                            <AlertDialogAction onClick={confirmChange}>Confirm</AlertDialogAction>
                        </AlertDialogFooter>
                    </AlertDialogContent>
                </AlertDialog>
            )}
        </div>
    )
}
