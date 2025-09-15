import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { products, productsWithSingleImage } from '@/lib/products';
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
import ProductDetailsClient from './product-details-client';

export default function ProductPage({ params }: { params: { id: string } }) {
  const productId = parseInt(params.id, 10);
  const product = products.find((p) => p.id === productId);

  if (!product) {
    notFound();
  }

  const relatedProducts = productsWithSingleImage.filter(p => p.category === product.category && p.id !== product.id).slice(0, 4);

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
              <Link href="/products">Products</Link>
            </BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbPage>{product.name}</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>

      <ProductDetailsClient product={product} />

      {/* Related Products */}
      <div className="mt-24">
        <h2 className="text-3xl font-bold text-center mb-12">You Might Also Like</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
            {relatedProducts.map((relatedProduct) => (
              <Card key={relatedProduct.id} className="overflow-hidden group">
                <CardContent className="p-0">
                   <Link href={`/products/${relatedProduct.id}`}>
                    <div className="relative w-full h-80">
                      <Image
                        src={relatedProduct.image}
                        alt={relatedProduct.name}
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-300"
                        data-ai-hint="related fashion product"
                      />
                    </div>
                  </Link>
                  <div className="p-4">
                    <h3 className="font-semibold text-lg">{relatedProduct.name}</h3>
                    <p className="text-muted-foreground mt-1">{relatedProduct.category}</p>
                    <p className="font-bold mt-2">${relatedProduct.price.toFixed(2)}</p>
                    <Button asChild className="mt-4 w-full">
                      <Link href={`/products/${relatedProduct.id}`}>View Product</Link>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
       </div>
    </div>
  );
}
