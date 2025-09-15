
"use client";

import Link from "next/link";
import { Shirt, Twitter, Instagram, Facebook, Home, Package, ShoppingBag, User, Baby, Grip, LogIn, LogOut, UserPlus, Shield, ShoppingCart, QrCode, ScanLine, MoreHorizontal } from "lucide-react";
import { Sheet, SheetClose, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "./ui/sheet";
import { Button } from "./ui/button";
import { useAuth } from "@/lib/auth";
import { usePathname, useRouter } from "next/navigation";
import { cn } from "@/lib/utils";

const MaleIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
        <circle cx="12" cy="5" r="3" />
        <path d="M12 8v11" />
        <path d="M12 22a2 2 0 0 0 2-2" />
        <path d="M12 22a2 2 0 0 1-2-2" />
        <path d="M15 12h-6" />
    </svg>
)

const FemaleIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
        <circle cx="12" cy="5" r="3" />
        <path d="M12 8v7" />
        <path d="M15 12h-6" />
        <path d="m6 15 3 7" />
        <path d="m18 15-3 7" />
    </svg>
)


export default function Footer() {
  const { isLoggedIn, logout, isAdmin, logoutAdmin } = useAuth();
  const pathname = usePathname();
  const router = useRouter();
  
  const adminNavItems = [
    { href: "/admin", label: "Dashboard", icon: Home },
    { href: "/admin/products", label: "Products", icon: Package },
    { href: "/admin/orders", label: "Orders", icon: ShoppingCart },
  ];

  const adminMoreNavItems = [
     { href: "/admin/qr-generator", label: "QR Generate", icon: QrCode },
     { href: "/admin/qr-scanner", label: "QR Scan", icon: ScanLine },
  ]

  const handleAdminLogout = () => {
    logout();
    logoutAdmin();
    router.push('/');
  }

  if (pathname.startsWith('/login/admin')) {
      return null;
  }

  return (
    <>
      <footer className="border-t hidden md:block">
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
      {/* Mobile Footer */}
       <div className="fixed bottom-0 left-0 right-0 bg-background border-t shadow-lg md:hidden z-50">
        <div className="container mx-auto px-4 h-16 flex justify-around items-center">
            {isAdmin ? (
                <>
                {adminNavItems.map(({ href, label, icon: Icon }) => (
                    <Link key={label} href={href} className={cn(
                        "flex flex-col items-center hover:text-primary gap-1 w-20",
                        pathname === href ? "text-primary font-semibold" : "text-muted-foreground"
                    )}>
                        <Icon className="h-6 w-6"/>
                        <span className="text-xs text-center">{label}</span>
                    </Link>
                ))}
                 <Sheet>
                    <SheetTrigger asChild>
                        <Button variant="ghost" className="flex flex-col items-center h-auto text-muted-foreground hover:text-primary px-2 gap-1 w-20">
                            <MoreHorizontal className="h-6 w-6"/>
                            <span className="text-xs">More</span>
                        </Button>
                    </SheetTrigger>
                    <SheetContent side="bottom" className="h-auto">
                         <SheetHeader>
                            <SheetTitle className="mb-4 text-center">More Options</SheetTitle>
                        </SheetHeader>
                        <div className="grid grid-cols-3 gap-4">
                            {adminMoreNavItems.map(({ href, label, icon: Icon }) => (
                                <SheetClose asChild key={label}>
                                    <Link href={href} className={cn(
                                        "flex flex-col items-center p-2 rounded-lg gap-1",
                                         pathname === href ? "bg-secondary text-primary font-semibold" : "text-muted-foreground"
                                    )}>
                                        <Icon className="h-6 w-6"/>
                                        <span className="text-sm text-center">{label}</span>
                                    </Link>
                                </SheetClose>
                            ))}
                            <SheetClose asChild>
                                 <Button variant="ghost" onClick={handleAdminLogout} className="flex flex-col items-center h-auto text-destructive hover:text-destructive-foreground p-2 gap-1">
                                    <LogOut className="h-6 w-6" />
                                    <span className="text-sm">Logout</span>
                                 </Button>
                            </SheetClose>
                        </div>
                    </SheetContent>
                </Sheet>
                </>
            ) : (
            <>
                <Link href="/" className={cn("flex flex-col items-center hover:text-primary gap-1", pathname === "/" ? "text-primary" : "text-muted-foreground")}>
                    <Home className="h-6 w-6"/>
                    <span className="text-xs">Home</span>
                </Link>

                <Sheet>
                    <SheetTrigger asChild>
                        <Button variant="ghost" className="flex flex-col items-center h-auto text-muted-foreground hover:text-primary px-2">
                            <ShoppingBag className="h-6 w-6"/>
                            <span className="text-xs">Products</span>
                        </Button>
                    </SheetTrigger>
                    <SheetContent side="bottom" className="h-auto">
                        <SheetHeader>
                            <SheetTitle className="mb-4 text-center">Shop by Category</SheetTitle>
                        </SheetHeader>
                        <div className="flex justify-around">
                            <SheetClose asChild>
                                <Link href="/products?category=men" className="flex flex-col items-center text-muted-foreground hover:text-primary p-2 gap-1">
                                    <MaleIcon className="h-6 w-6" />
                                    <span className="font-medium text-sm">Men</span>
                                </Link>
                            </SheetClose>
                             <SheetClose asChild>
                                <Link href="/products?category=women" className="flex flex-col items-center text-muted-foreground hover:text-primary p-2 gap-1">
                                    <FemaleIcon className="h-6 w-6" />
                                    <span className="font-medium text-sm">Women</span>
                                </Link>
                            </SheetClose>
                             <SheetClose asChild>
                                <Link href="/products?category=kids" className="flex flex-col items-center text-muted-foreground hover:text-primary p-2 gap-1">
                                    <Baby className="h-6 w-6" />
                                    <span className="font-medium text-sm">Kids</span>
                                </Link>
                            </SheetClose>
                             <SheetClose asChild>
                                <Link href="/products" className="flex flex-col items-center text-muted-foreground hover:text-primary p-2 gap-1">
                                    <Grip className="h-6 w-6" />
                                    <span className="font-medium text-sm">All</span>
                                </Link>
                            </SheetClose>
                        </div>
                    </SheetContent>
                </Sheet>

                <Link href="/orders" className={cn("flex flex-col items-center hover:text-primary gap-1", pathname.startsWith("/orders") ? "text-primary" : "text-muted-foreground")}>
                    <Package className="h-6 w-6"/>
                    <span className="text-xs">Orders</span>
                </Link>

                 <Sheet>
                    <SheetTrigger asChild>
                        <Button variant="ghost" className="flex flex-col items-center h-auto text-muted-foreground hover:text-primary px-2">
                            <User className="h-6 w-6"/>
                            <span className="text-xs">Profile</span>
                        </Button>
                    </SheetTrigger>
                    <SheetContent side="bottom" className="h-auto">
                        <SheetHeader>
                            <SheetTitle className="mb-4 text-center">My Account</SheetTitle>
                        </SheetHeader>
                         {isLoggedIn ? (
                            <div className="flex justify-around">
                                <SheetClose asChild>
                                    <Link href="/profile" className="flex flex-col items-center text-muted-foreground hover:text-primary p-2 gap-1">
                                        <User className="h-6 w-6" />
                                        <span className="font-medium text-sm">Profile</span>
                                    </Link>
                                </SheetClose>
                                 <SheetClose asChild>
                                    <Link href="/orders" className="flex flex-col items-center text-muted-foreground hover:text-primary p-2 gap-1">
                                        <Package className="h-6 w-6" />
                                        <span className="font-medium text-sm">Orders</span>
                                    </Link>
                                </SheetClose>
                                <SheetClose asChild>
                                    <Link href={isAdmin ? "/admin" : "/login/admin"} className="flex flex-col items-center text-muted-foreground hover:text-primary p-2 gap-1">
                                        <Shield className="h-6 w-6" />
                                        <span className="font-medium text-sm">Admin</span>
                                    </Link>
                                </SheetClose>
                                 <SheetClose asChild>
                                    <Button onClick={logout} variant="ghost" className="flex flex-col items-center h-auto text-destructive hover:text-destructive-foreground/80 p-2 gap-1">
                                        <LogOut className="h-6 w-6" />
                                        <span className="font-medium text-sm">Logout</span>
                                    </Button>
                                </SheetClose>
                            </div>
                        ) : (
                            <div className="flex justify-around">
                                 <SheetClose asChild>
                                    <Link href="/login" className="flex flex-col items-center text-muted-foreground hover:text-primary p-2 gap-1">
                                        <LogIn className="h-6 w-6" />
                                        <span className="font-medium text-sm">Login</span>
                                    </Link>
                                </SheetClose>
                                 <SheetClose asChild>
                                    <Link href="/signup" className="flex flex-col items-center text-muted-foreground hover:text-primary p-2 gap-1">
                                        <UserPlus className="h-6 w-6" />
                                        <span className="font-medium text-sm">Sign Up</span>
                                    </Link>
                                </SheetClose>
                                  <SheetClose asChild>
                                    <Link href="/login/admin" className="flex flex-col items-center text-muted-foreground hover:text-primary p-2 gap-1">
                                        <Shield className="h-6 w-6" />
                                        <span className="font-medium text-sm">Admin</span>
                                    </Link>
                                </SheetClose>
                            </div>
                        )}
                    </SheetContent>
                </Sheet>
            </>
            )}
        </div>
      </div>
    </>
  );
}
