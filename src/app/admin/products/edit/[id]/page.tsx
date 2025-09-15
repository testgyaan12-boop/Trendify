
"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter, useParams } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { toast } from "sonner";
import { ArrowLeft, Loader2 } from "lucide-react";
import { products, Product } from "@/lib/products";

export default function EditProductPage() {
  const router = useRouter();
  const params = useParams();
  const id = Array.isArray(params.id) ? params.id[0] : params.id;
  const productId = id ? parseInt(id, 10) : NaN;
  
  const [productToEdit, setProductToEdit] = useState<Product | undefined>(undefined);
  const [name, setName] = useState('');
  const [price, setPrice] = useState(0);
  const [category, setCategory] = useState('Men');
  const [status, setStatus] = useState('Live');
  const [availability, setAvailability] = useState('In Stock');
  const [description, setDescription] = useState('');
  const [sizes, setSizes] = useState('');
  const [images, setImages] = useState('');

  useEffect(() => {
    if (!isNaN(productId)) {
      const foundProduct = products.find(p => p.id === productId);
      setProductToEdit(foundProduct);
      if (foundProduct) {
        setName(foundProduct.name);
        setPrice(foundProduct.price);
        setCategory(foundProduct.category);
        setStatus(foundProduct.status);
        setAvailability(foundProduct.availability);
        setDescription(foundProduct.description);
        setSizes(foundProduct.sizes.join(', '));
        setImages(foundProduct.images.join('\n'));
      }
    }
  }, [productId]);


  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Here you would typically handle form submission,
    // e.g., by sending data to your backend API to update the product.
    // For this prototype, we'll just show a success message and redirect.
    toast.success(`Product "${name}" updated successfully!`);
    router.push("/admin/products");
  };

  if (!productToEdit) {
    return (
        <div className="flex-grow p-4 md:p-8 flex items-center justify-center">
            <Loader2 className="h-8 w-8 animate-spin" />
        </div>
    )
  }

  return (
    <div className="flex-grow p-4 md:p-8">
        <div className="flex items-center gap-4 mb-8">
            <Button variant="outline" size="icon" className="h-7 w-7" asChild>
                <Link href="/admin/products">
                    <ArrowLeft className="h-4 w-4" />
                    <span className="sr-only">Back</span>
                </Link>
            </Button>
            <h1 className="flex-1 shrink-0 whitespace-nowrap text-xl font-semibold tracking-tight sm:grow-0">
                Edit Product
            </h1>
        </div>
      <Card>
        <CardHeader>
          <CardTitle>Product Details</CardTitle>
          <CardDescription>Fill out the form below to update the product.</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="grid gap-6">
             <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="grid gap-3">
                    <Label htmlFor="name">Product Name</Label>
                    <Input id="name" type="text" value={name} onChange={(e) => setName(e.target.value)} required />
                </div>
                <div className="grid gap-3">
                    <Label htmlFor="price">Price</Label>
                    <Input id="price" type="number" value={price} onChange={(e) => setPrice(parseFloat(e.target.value))} required step="0.01" />
                </div>
            </div>

            <div className="grid gap-3">
              <Label>Category</Label>
              <RadioGroup value={category} onValueChange={setCategory} className="flex flex-col sm:flex-row gap-4">
                <div className="flex items-center space-x-2">
                    <RadioGroupItem value="Men" id="r-men" />
                    <Label htmlFor="r-men">Men</Label>
                </div>
                 <div className="flex items-center space-x-2">
                    <RadioGroupItem value="Women" id="r-women" />
                    <Label htmlFor="r-women">Women</Label>
                </div>
                 <div className="flex items-center space-x-2">
                    <RadioGroupItem value="Kids" id="r-kids" />
                    <Label htmlFor="r-kids">Kids</Label>
                </div>
              </RadioGroup>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                 <div className="grid gap-3">
                    <Label>Status</Label>
                    <RadioGroup value={status} onValueChange={setStatus} className="flex gap-4">
                        <div className="flex items-center space-x-2">
                            <RadioGroupItem value="Live" id="r-live" />
                            <Label htmlFor="r-live">Live</Label>
                        </div>
                        <div className="flex items-center space-x-2">
                            <RadioGroupItem value="Draft" id="r-draft" />
                            <Label htmlFor="r-draft">Draft</Label>
                        </div>
                    </RadioGroup>
                </div>
                 <div className="grid gap-3">
                    <Label>Availability</Label>
                    <RadioGroup value={availability} onValueChange={setAvailability} className="flex gap-4">
                        <div className="flex items-center space-x-2">
                            <RadioGroupItem value="In Stock" id="r-in-stock" />
                            <Label htmlFor="r-in-stock">In Stock</Label>
                        </div>
                        <div className="flex items-center space-x-2">
                            <RadioGroupItem value="Out of Stock" id="r-out-of-stock" />
                            <Label htmlFor="r-out-of-stock">Out of Stock</Label>
                        </div>
                    </RadioGroup>
                </div>
            </div>

            <div className="grid gap-3">
              <Label htmlFor="description">Description</Label>
              <Textarea id="description" value={description} onChange={(e) => setDescription(e.target.value)} required />
            </div>

            <div className="grid gap-3">
              <Label htmlFor="sizes">Sizes</Label>
              <Input id="sizes" type="text" value={sizes} onChange={(e) => setSizes(e.target.value)} required />
              <p className="text-xs text-muted-foreground">Enter sizes separated by commas.</p>
            </div>

             <div className="grid gap-3">
              <Label htmlFor="images">Images</Label>
              <Textarea id="images" value={images} onChange={(e) => setImages(e.target.value)} required />
              <p className="text-xs text-muted-foreground">Enter one image URL per line. The first image will be the main display image.</p>
            </div>

            <div className="flex justify-end gap-2">
                <Button type="button" variant="outline" onClick={() => router.back()}>Cancel</Button>
                <Button type="submit">Save Changes</Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}

    