
"use client";

import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Separator } from '@/components/ui/separator';
import { useCart } from '@/lib/cart';
import { Minus, Plus, Trash2 } from 'lucide-react';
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

export default function CartClient() {
  const { items, updateItemQuantity, removeItem, clearCart, getTotalPrice } = useCart();

  if (items.length === 0) {
    return (
      <div className="text-center">
        <p className="text-xl mb-4">Your cart is empty.</p>
        <Button asChild>
          <Link href="/products">Continue Shopping</Link>
        </Button>
      </div>
    );
  }

  return (
    <div className="grid lg:grid-cols-3 gap-8">
      <div className="lg:col-span-2">
        <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl font-semibold">Your Items</h2>
             <AlertDialog>
                <AlertDialogTrigger asChild>
                    <Button variant="outline">Clear Cart</Button>
                </AlertDialogTrigger>
                <AlertDialogContent>
                <AlertDialogHeader>
                    <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
                    <AlertDialogDescription>
                    This action will permanently delete all items from your shopping cart.
                    </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                    <AlertDialogCancel>Cancel</AlertDialogCancel>
                    <AlertDialogAction onClick={clearCart}>
                    Clear Cart
                    </AlertDialogAction>
                </AlertDialogFooter>
                </AlertDialogContent>
            </AlertDialog>
        </div>
        <div className="space-y-4">
          {items.map(item => (
            <div key={item.id + item.size} className="flex items-start sm:items-center gap-4 p-4 border rounded-lg shadow-sm">
              <div className="relative w-20 h-20 sm:w-24 sm:h-24 rounded-md overflow-hidden flex-shrink-0">
                <Image src={item.image} alt={item.name} fill className="object-cover" />
              </div>
              <div className="flex-grow flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div className="flex-grow">
                    <Link href={`/products/${item.id}`} className="font-semibold text-lg hover:underline">{item.name}</Link>
                    <p className="text-sm text-muted-foreground">Size: {item.size}</p>
                    <p className="font-bold sm:hidden mt-2">${item.price.toFixed(2)}</p>
                </div>
                 <div className="flex items-center gap-4">
                    <div className="flex items-center border rounded-md w-fit">
                        <Button variant="ghost" size="icon" onClick={() => updateItemQuantity(item.id, item.size, item.quantity - 1)}>
                            <Minus className="h-4 w-4" />
                        </Button>
                        <span className="w-10 text-center">{item.quantity}</span>
                        <Button variant="ghost" size="icon" onClick={() => updateItemQuantity(item.id, item.size, item.quantity + 1)}>
                            <Plus className="h-4 w-4" />
                        </Button>
                    </div>
                    <p className="font-bold text-lg hidden sm:block">${(item.price * item.quantity).toFixed(2)}</p>
                     <AlertDialog>
                      <AlertDialogTrigger asChild>
                        <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-destructive">
                            <Trash2 className="h-4 w-4" />
                        </Button>
                      </AlertDialogTrigger>
                      <AlertDialogContent>
                        <AlertDialogHeader>
                          <AlertDialogTitle>Are you sure?</AlertDialogTitle>
                          <AlertDialogDescription>
                            This action will remove {item.name} from your cart.
                          </AlertDialogDescription>
                        </AlertDialogHeader>
                        <AlertDialogFooter>
                          <AlertDialogCancel>Cancel</AlertDialogCancel>
                          <AlertDialogAction onClick={() => removeItem(item.id, item.size)}>
                            Remove
                          </AlertDialogAction>
                        </AlertDialogFooter>
                      </AlertDialogContent>
                    </AlertDialog>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="lg:col-span-1">
        <div className="p-6 bg-secondary rounded-lg sticky top-24">
            <h2 className="text-xl font-bold mb-4">Order Summary</h2>
            <div className="flex justify-between mb-2">
                <span>Subtotal</span>
                <span>${getTotalPrice().toFixed(2)}</span>
            </div>
            <div className="flex justify-between mb-2">
                <span>Shipping</span>
                <span>Free</span>
            </div>
            <div className="flex justify-between mb-4 text-muted-foreground">
                <span>Taxes</span>
                <span>Calculated at checkout</span>
            </div>
            <Separator />
            <div className="flex justify-between font-bold text-lg my-4">
                <span>Total</span>
                <span>${getTotalPrice().toFixed(2)}</span>
            </div>
            <Button asChild size="lg" className="w-full">
                <Link href="/checkout">Proceed to Checkout</Link>
            </Button>
        </div>
      </div>
    </div>
  );
}
