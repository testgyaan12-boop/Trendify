
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { productsWithSingleImage as products } from "@/lib/products";
import { Input } from "@/components/ui/input";
import { ArrowRight, Award, Clock, PackageCheck } from "lucide-react";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";

export default function Home() {
  const featuredProducts = products.slice(0, 4);
  const newArrivals = products.slice(4, 8);

  return (
    <div className="flex flex-col">
      <section className="relative w-full h-[60vh] md:h-[80vh] flex items-center justify-center text-center text-white">
        <Image
          src="https://picsum.photos/seed/1/1800/1200"
          alt="Hero background"
          fill
          className="object-cover -z-10 brightness-50"
          data-ai-hint="fashion collection"
        />
        <div className="bg-black/30 p-8 rounded-xl backdrop-blur-sm max-w-2xl">
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight">Step Into Style</h1>
          <p className="mt-4 text-lg md:text-xl max-w-xl mx-auto">Explore our curated collection of the latest trends and timeless classics. Your new favorite outfit awaits.</p>
          <Button asChild size="lg" className="mt-8">
            <Link href="/products">Shop The Collection</Link>
          </Button>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">Featured Products</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
            {featuredProducts.map((product) => (
              <Card key={product.id} className="overflow-hidden group">
                <CardContent className="p-0">
                  <Link href={`/products/${product.id}`}>
                    <div className="relative w-full h-80">
                      <Image
                        src={product.image}
                        alt={product.name}
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-300"
                        data-ai-hint="fashion product"
                      />
                    </div>
                  </Link>
                  <div className="p-4">
                    <h3 className="font-semibold text-lg">{product.name}</h3>
                    <p className="text-sm text-muted-foreground mt-1 line-clamp-2 h-10">{product.description}</p>
                    <p className="font-bold mt-2">${product.price.toFixed(2)}</p>
                    <Button asChild className="mt-4 w-full">
                      <Link href={`/products/${product.id}`}>View Product</Link>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
          <div className="text-center mt-12">
            <Button asChild variant="secondary">
              <Link href="/products">View All Products</Link>
            </Button>
          </div>
        </div>
      </section>
      
      <section className="bg-secondary py-16 md:py-24">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">Shop by Category</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
            <Link href="/products?category=men">
              <div className="relative h-96 rounded-lg overflow-hidden group">
                <Image src="https://picsum.photos/seed/2/600/800" alt="Men's Fashion" fill className="object-cover group-hover:scale-105 transition-transform duration-300" data-ai-hint="male model" />
                <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                  <h3 className="text-white text-3xl font-bold">Men</h3>
                </div>
              </div>
            </Link>
            <Link href="/products?category=women">
              <div className="relative h-96 rounded-lg overflow-hidden group">
                <Image src="https://picsum.photos/seed/3/600/800" alt="Women's Fashion" fill className="object-cover group-hover:scale-105 transition-transform duration-300" data-ai-hint="female model" />
                <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                  <h3 className="text-white text-3xl font-bold">Women</h3>
                </div>
              </div>
            </Link>
            <Link href="/products?category=kids">
              <div className="relative h-96 rounded-lg overflow-hidden group">
                <Image src="https://picsum.photos/seed/4/600/800" alt="Kids' Fashion" fill className="object-cover group-hover:scale-105 transition-transform duration-300" data-ai-hint="child model" />
                <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                  <h3 className="text-white text-3xl font-bold">Kids</h3>
                </div>
              </div>
            </Link>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">New Arrivals</h2>
          <Carousel
            opts={{
              align: "start",
              loop: true,
            }}
            className="w-full"
          >
            <CarouselContent>
              {newArrivals.map((product) => (
                <CarouselItem key={product.id} className="sm:basis-1/2 md:basis-1/3 lg:basis-1/4">
                  <div className="p-1">
                  <Card className="overflow-hidden group">
                    <CardContent className="p-0">
                      <Link href={`/products/${product.id}`}>
                        <div className="relative w-full h-80">
                          <Image
                            src={product.image}
                            alt={product.name}
                            fill
                            className="object-cover group-hover:scale-105 transition-transform duration-300"
                            data-ai-hint="new fashion product"
                          />
                        </div>
                      </Link>
                      <div className="p-4">
                        <h3 className="font-semibold text-lg">{product.name}</h3>
                        <p className="text-sm text-muted-foreground mt-1 line-clamp-2 h-10">{product.description}</p>
                        <p className="font-bold mt-2">${product.price.toFixed(2)}</p>
                        <Button asChild className="mt-4 w-full">
                          <Link href={`/products/${product.id}`}>View Product</Link>
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious className="hidden md:flex" />
            <CarouselNext className="hidden md:flex" />
          </Carousel>
        </div>
      </section>

      <section className="bg-muted py-16 md:py-24">
        <div className="container mx-auto px-4">
            <div className="grid md:grid-cols-3 gap-8 text-center">
                <div className="flex flex-col items-center">
                    <PackageCheck className="h-10 w-10 mb-4 text-primary" />
                    <h3 className="font-bold text-xl mb-2">Fast Shipping</h3>
                    <p className="text-muted-foreground">Get your orders delivered to your doorstep in record time.</p>
                </div>
                 <div className="flex flex-col items-center">
                    <Award className="h-10 w-10 mb-4 text-primary" />
                    <h3 className="font-bold text-xl mb-2">Quality Guarantee</h3>
                    <p className="text-muted-foreground">We stand by the quality of our products, ensuring you get the best.</p>
                </div>
                 <div className="flex flex-col items-center">
                    <Clock className="h-10 w-10 mb-4 text-primary" />
                    <h3 className="font-bold text-xl mb-2">Easy Returns</h3>
                    <p className="text-muted-foreground">Not satisfied? Our hassle-free return policy has you covered.</p>
                </div>
            </div>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="bg-secondary p-8 md:p-16 rounded-lg text-center">
            <h2 className="text-3xl font-bold">Join Our Newsletter</h2>
            <p className="text-muted-foreground mt-2 mb-6 max-w-lg mx-auto">Sign up to receive updates on new arrivals, special offers, and other discount information.</p>
            <form className="flex max-w-md mx-auto">
              <Input type="email" placeholder="Enter your email address" className="h-12 flex-grow rounded-r-none" />
              <Button type="submit" size="lg" className="rounded-l-none">
                Subscribe <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </form>
          </div>
        </div>
      </section>

    </div>
  );
}
