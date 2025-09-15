import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { productsWithSingleImage as products } from "@/lib/products";

export default function Home() {
  const featuredProducts = products.slice(0, 4);

  return (
    <div className="flex flex-col">
      <section className="relative w-full h-[50vh] md:h-[75vh] flex items-center justify-center text-center text-white">
        <Image
          src="https://picsum.photos/seed/1/1800/1200"
          alt="Hero background"
          fill
          className="object-cover -z-10"
          data-ai-hint="fashion collection"
        />
        <div className="bg-black/50 p-8 rounded-lg">
          <h1 className="text-4xl md:text-6xl font-bold">New Collection is Here</h1>
          <p className="mt-4 text-lg md:text-xl">Discover the latest trends in fashion.</p>
          <Button asChild className="mt-8">
            <Link href="/products">Shop Now</Link>
          </Button>
        </div>
      </section>

      <section className="py-12 md:py-24">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">Featured Products</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
            {featuredProducts.map((product) => (
              <Card key={product.id}>
                <CardContent className="p-4">
                  <Link href={`/products/${product.id}`}>
                    <div className="relative w-full h-64">
                      <Image
                        src={product.image}
                        alt={product.name}
                        fill
                        className="object-cover rounded-md"
                        data-ai-hint="fashion product"
                      />
                    </div>
                  </Link>
                  <h3 className="mt-4 font-semibold text-lg">{product.name}</h3>
                  <p className="text-muted-foreground mt-1">{product.category}</p>
                  <p className="font-bold mt-2">${product.price.toFixed(2)}</p>
                  <Button asChild className="mt-4 w-full">
                    <Link href={`/products/${product.id}`}>View Product</Link>
                  </Button>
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
      
      <section className="bg-secondary py-12 md:py-24">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">Shop by Category</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
            <Link href="/products?category=men">
              <div className="relative h-80 rounded-lg overflow-hidden group">
                <Image src="https://picsum.photos/seed/2/600/800" alt="Men's Fashion" fill className="object-cover group-hover:scale-105 transition-transform duration-300" data-ai-hint="male model" />
                <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                  <h3 className="text-white text-3xl font-bold">Men</h3>
                </div>
              </div>
            </Link>
            <Link href="/products?category=women">
              <div className="relative h-80 rounded-lg overflow-hidden group">
                <Image src="https://picsum.photos/seed/3/600/800" alt="Women's Fashion" fill className="object-cover group-hover:scale-105 transition-transform duration-300" data-ai-hint="female model" />
                <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                  <h3 className="text-white text-3xl font-bold">Women</h3>
                </div>
              </div>
            </Link>
            <Link href="/products?category=kids">
              <div className="relative h-80 rounded-lg overflow-hidden group">
                <Image src="https://picsum.photos/seed/4/600/800" alt="Kids' Fashion" fill className="object-cover group-hover:scale-105 transition-transform duration-300" data-ai-hint="child model" />
                <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                  <h3 className="text-white text-3xl font-bold">Kids</h3>
                </div>
              </div>
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
}
