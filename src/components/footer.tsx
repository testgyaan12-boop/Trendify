import Link from "next/link";
import { Shirt, Twitter, Instagram, Facebook } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t">
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <Link href="/" className="flex items-center space-x-2 mb-4">
              <Shirt className="h-8 w-8" />
              <span className="font-bold text-xl">Vogue Vault</span>
            </Link>
            <p className="text-muted-foreground">Your one-stop shop for the latest fashion trends.</p>
          </div>
          <div>
            <h3 className="font-semibold mb-4">Shop</h3>
            <ul className="space-y-2">
              <li><Link href="/products?category=men" className="text-muted-foreground hover:text-foreground">Men</Link></li>
              <li><Link href="/products?category=women" className="text-muted-foreground hover:text-foreground">Women</Link></li>
              <li><Link href="/products?category=kids" className="text-muted-foreground hover:text-foreground">Kids</Link></li>
              <li><Link href="/products" className="text-muted-foreground hover:text-foreground">All Products</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="font-semibold mb-4">Customer Service</h3>
            <ul className="space-y-2">
              <li><Link href="/contact" className="text-muted-foreground hover:text-foreground">Contact Us</Link></li>
              <li><Link href="/faq" className="text-muted-foreground hover:text-foreground">FAQ</Link></li>
              <li><Link href="/shipping" className="text-muted-foreground hover:text-foreground">Shipping & Returns</Link></li>
              <li><Link href="/track-order" className="text-muted-foreground hover:text-foreground">Track Order</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="font-semibold mb-4">Follow Us</h3>
            <div className="flex space-x-4">
              <Link href="#" className="text-muted-foreground hover:text-foreground"><Twitter /></Link>
              <Link href="#" className="text-muted-foreground hover:text-foreground"><Instagram /></Link>
              <Link href="#" className="text-muted-foreground hover:text-foreground"><Facebook /></Link>
            </div>
          </div>
        </div>
        <div className="border-t mt-8 pt-8 flex flex-col md:flex-row justify-between items-center text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} Vogue Vault. All rights reserved.</p>
          <div className="flex space-x-4 mt-4 md:mt-0">
            <Link href="/privacy" className="hover:text-foreground">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-foreground">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
