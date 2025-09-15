
"use client";

import { useState, useEffect } from 'react';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { Minus, Plus, Share2, Star } from 'lucide-react';
import type { Product } from '@/lib/products';
import { useCart } from '@/lib/cart';
import { toast } from "sonner";
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';

export default function ProductDetailsClient({ product }: { product: Product }) {
  const [quantity, setQuantity] = useState(1);
  const [selectedImage, setSelectedImage] = useState(product.images[0]);
  const [selectedSize, setSelectedSize] = useState(product.sizes[0]);
  const [isShareable, setIsShareable] = useState(false);
  const { addItem } = useCart();

  useEffect(() => {
    // Web Share API is only available on client and in secure contexts (HTTPS)
    if (navigator.share) {
      setIsShareable(true);
    }
  }, []);

  const handleAddToCart = () => {
    addItem({
        id: product.id,
        name: product.name,
        price: product.price,
        image: product.images[0],
        size: selectedSize,
        quantity: quantity,
    });
    toast.success(`${product.name} added to cart!`);
  };

  const handleShare = async () => {
    const shareData = {
      title: product.name,
      text: `Check out this product: ${product.name}`,
      url: window.location.href,
    };

    try {
        // Fetch the image and convert it to a blob
        const response = await fetch(product.images[0]);
        const blob = await response.blob();
        const file = new File([blob], `${product.name.replace(/\s/g, '_')}.jpg`, { type: blob.type });

        if (navigator.canShare && navigator.canShare({ files: [file] })) {
             await navigator.share({
                ...shareData,
                files: [file],
            });
            toast.info("Product shared!");
        } else {
            await navigator.share(shareData);
            toast.info("Product shared!");
        }
    } catch (error) {
        // Fallback to sharing without image if it fails or is not supported
        try {
            await navigator.share(shareData);
            toast.info("Product shared!");
        } catch (err) {
            console.error("Share failed:", err);
            toast.error("Could not share product.");
        }
    }
  };

  return (
    <>
    <div className="grid md:grid-cols-2 gap-12">
      {/* Image Gallery */}
      <div className="flex flex-col gap-4">
        <div className="relative aspect-square rounded-lg overflow-hidden border">
          <Image
            src={selectedImage}
            alt={product.name}
            fill
            className="object-cover"
            data-ai-hint="product main image"
          />
        </div>
        <div className="grid grid-cols-4 gap-4">
          {product.images.map((image, index) => (
            <button
              key={index}
              onClick={() => setSelectedImage(image)}
              className={`relative aspect-square rounded-md overflow-hidden border-2 ${selectedImage === image ? 'border-primary' : 'border-transparent'}`}
            >
              <Image
                src={image}
                alt={`${product.name} thumbnail ${index + 1}`}
                fill
                className="object-cover"
                 data-ai-hint="product thumbnail"
              />
            </button>
          ))}
        </div>
      </div>

      {/* Product Details */}
      <div className="flex flex-col">
        <h1 className="text-3xl md:text-4xl font-bold">{product.name}</h1>
        <p className="text-muted-foreground mt-2">{product.category}</p>
        <p className="text-3xl font-bold mt-4">${product.price.toFixed(2)}</p>
        <Separator className="my-6" />

        {/* Size Selector */}
        <div>
          <h3 className="font-semibold mb-2">Size</h3>
          <div className="flex gap-2">
            {product.sizes.map((size) => (
              <Button
                key={size}
                variant={selectedSize === size ? 'default' : 'outline'}
                onClick={() => setSelectedSize(size)}
              >
                {size}
              </Button>
            ))}
          </div>
        </div>
        <Separator className="my-6" />

        {/* Quantity and Add to Cart */}
        <div className="flex items-center gap-4">
          <div className="flex items-center border rounded-md">
            <Button variant="ghost" size="icon" onClick={() => setQuantity(Math.max(1, quantity - 1))}>
              <Minus className="h-4 w-4" />
            </Button>
            <span className="w-10 text-center">{quantity}</span>
            <Button variant="ghost" size="icon" onClick={() => setQuantity(quantity + 1)}>
              <Plus className="h-4 w-4" />
            </Button>
          </div>
          <Button size="lg" className="flex-grow" onClick={handleAddToCart}>Add to Cart</Button>
          {isShareable && (
             <Button variant="outline" size="icon" onClick={handleShare}>
                <Share2 className="h-5 w-5" />
                <span className="sr-only">Share</span>
            </Button>
          )}
        </div>
      </div>
    </div>
    <div className="mt-16 grid md:grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-8">
        <Card className="lg:col-span-1 xl:col-span-1">
            <CardHeader>
                <CardTitle>Description</CardTitle>
            </CardHeader>
            <CardContent className="text-muted-foreground leading-relaxed">
                {product.description}
            </CardContent>
        </Card>
        <Card className="lg:col-span-1 xl:col-span-2">
            <CardHeader>
                <CardTitle>Customer Reviews</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
                {product.reviews.map((review, index) => (
                    <div key={index} className="flex gap-4">
                        <Avatar>
                            <AvatarImage src={`https://picsum.photos/seed/review${index}/40/40`} />
                            <AvatarFallback>{review.author.charAt(0)}</AvatarFallback>
                        </Avatar>
                        <div className="flex-grow">
                            <div className="flex items-center justify-between">
                                <p className="font-semibold">{review.author}</p>
                                <div className="flex items-center gap-1">
                                    {[...Array(5)].map((_, i) => (
                                        <Star key={i} className={`h-4 w-4 ${i < review.rating ? 'text-yellow-400 fill-yellow-400' : 'text-muted-foreground'}`} />
                                    ))}
                                </div>
                            </div>
                            <p className="text-muted-foreground mt-2">{review.comment}</p>
                        </div>
                    </div>
                ))}
            </CardContent>
        </Card>
        <Card className="lg:col-span-2 xl:col-span-3">
             <CardHeader>
                <CardTitle>Shipping & Returns</CardTitle>
            </CardHeader>
            <CardContent className="text-muted-foreground space-y-4 leading-relaxed">
                <div>
                    <h4 className="font-semibold text-foreground mb-1">Shipping</h4>
                    <p>{product.shippingReturns.shipping}</p>
                </div>
                <div>
                    <h4 className="font-semibold text-foreground mb-1">Returns</h4>
                    <p>{product.shippingReturns.returns}</p>
                </div>
            </CardContent>
        </Card>
    </div>
    </>
  );
}

