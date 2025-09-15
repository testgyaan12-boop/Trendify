
import Image from 'next/image';
import Link from 'next/link';
import { productsWithSingleImage as products } from '@/lib/products';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";

export default function ProductsPage() {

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
                <BreadcrumbPage>Products</BreadcrumbPage>
            </BreadcrumbItem>
            </BreadcrumbList>
      </Breadcrumb>
      
      <h1 className="text-3xl font-bold mb-8">All Products</h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
        {products.map((product) => (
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
    </div>
  );
}
