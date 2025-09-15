
"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { productsWithSingleImage as products, Product } from "@/lib/products";
import { ChevronDown, Loader2, QrCode, Share2 } from "lucide-react";
import QRCode from 'qrcode';
import Image from "next/image";
import { toast } from "sonner";
import { Table, TableBody, TableCell, TableRow } from "@/components/ui/table";


interface GeneratedCode {
    product: Product;
    qrCodeUrl: string;
    timestamp: string; // Store as ISO string for easier serialization
}

const LOCAL_STORAGE_KEY = 'generatedQRCodes';

export default function QrGeneratorPage() {
    const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
    const [generatedCodes, setGeneratedCodes] = useState<GeneratedCode[]>([]);
    const [isGenerating, setIsGenerating] = useState(false);

    useEffect(() => {
        try {
            const storedCodes = localStorage.getItem(LOCAL_STORAGE_KEY);
            if (storedCodes) {
                setGeneratedCodes(JSON.parse(storedCodes));
            }
        } catch (error) {
            console.error("Failed to load QR codes from local storage", error);
            toast.error("Could not load previously generated QR codes.");
        }
    }, []);

    useEffect(() => {
        // This effect runs only when generatedCodes changes, preventing unnecessary writes on initial load.
        if (generatedCodes.length > 0) {
            try {
                localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(generatedCodes));
            } catch (error) {
                console.error("Failed to save QR codes to local storage", error);
            }
        }
    }, [generatedCodes]);


    const handleGenerate = async () => {
        if (!selectedProduct) {
            toast.error("Please select a product first.");
            return;
        }

        setIsGenerating(true);
        try {
            const productData = {
                id: selectedProduct.id,
                name: selectedProduct.name,
                price: selectedProduct.price,
                category: selectedProduct.category,
            };
            const qrCodeUrl = await QRCode.toDataURL(JSON.stringify(productData), {
                width: 512,
                margin: 2,
            });
            
            setGeneratedCodes(prev => [
                { product: selectedProduct, qrCodeUrl, timestamp: new Date().toISOString() },
                ...prev,
            ]);
            toast.success(`QR Code generated for ${selectedProduct.name}`);
            setSelectedProduct(null); // Reset dropdown
        } catch (err) {
            console.error(err);
            toast.error("Failed to generate QR Code.");
        } finally {
            setIsGenerating(false);
        }
    };

    const handleShare = async (code: GeneratedCode) => {
        if (!navigator.share) {
            toast.error("Sharing is not supported on your device or browser.");
            return;
        }
        
        try {
            const response = await fetch(code.qrCodeUrl);
            const blob = await response.blob();
            const filename = `${code.product.name.replace(/\s+/g, '_').toLowerCase()}_qrcode.png`;
            const file = new File([blob], filename, { type: blob.type });

            const shareData = {
                title: `QR Code for ${code.product.name}`,
                text: `Here is the QR code for the product: ${code.product.name}`,
                files: [file],
            };

            if (navigator.canShare && navigator.canShare(shareData)) {
                await navigator.share(shareData);
                toast.success("QR Code shared successfully!");
            } else {
                 toast.error("This file cannot be shared.");
            }
        } catch (error) {
            console.error("Sharing failed:", error);
            toast.error("Could not share the QR Code.");
        }
    };

    return (
        <div className="flex-grow p-4 md:p-8">
            <h1 className="text-3xl font-bold mb-8">QR Code Generator</h1>

            <Card className="mb-8">
                <CardHeader>
                    <CardTitle>Generate New QR Code</CardTitle>
                    <CardDescription>Select a product to generate a unique QR code for it.</CardDescription>
                </CardHeader>
                <CardContent className="flex flex-col sm:flex-row gap-4">
                     <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                            <Button variant="outline" className="w-full sm:w-auto justify-between">
                                {selectedProduct ? selectedProduct.name : "Select a Product"}
                                <ChevronDown className="ml-2 h-4 w-4" />
                            </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent className="w-full sm:w-[--radix-dropdown-menu-trigger-width] max-h-60 overflow-y-auto">
                            {products.map(product => (
                                <DropdownMenuItem key={product.id} onSelect={() => setSelectedProduct(product)}>
                                    {product.name}
                                </DropdownMenuItem>
                            ))}
                        </DropdownMenuContent>
                    </DropdownMenu>

                    <Button onClick={handleGenerate} disabled={!selectedProduct || isGenerating} className="w-full sm:w-auto">
                        {isGenerating ? (
                            <>
                                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                                Generating...
                            </>
                        ) : (
                             <>
                                <QrCode className="mr-2 h-4 w-4" />
                                Generate
                            </>
                        )}
                    </Button>
                </CardContent>
            </Card>

            <Card>
                <CardHeader>
                    <CardTitle>Generated QR Codes</CardTitle>
                    <CardDescription>View and manage your previously generated QR codes.</CardDescription>
                </CardHeader>
                <CardContent>
                    {generatedCodes.length > 0 ? (
                         <Accordion type="single" collapsible className="w-full">
                            {generatedCodes.map((code, index) => (
                                <AccordionItem value={`item-${index}`} key={code.timestamp}>
                                    <AccordionTrigger>
                                        <div className="flex items-center gap-4">
                                            <div className="w-12 h-12 relative flex-shrink-0 hidden sm:block">
                                                <Image src={code.product.image} alt={code.product.name} fill className="object-cover rounded-md" />
                                            </div>
                                            <div className="text-left">
                                                <p className="font-semibold">{code.product.name}</p>
                                                <p className="text-sm text-muted-foreground">Generated: {new Date(code.timestamp).toLocaleString()}</p>
                                            </div>
                                        </div>
                                    </AccordionTrigger>
                                    <AccordionContent>
                                        <div className="flex flex-col md:flex-row gap-6 p-4 bg-muted/50 rounded-lg">
                                            <div className="flex-shrink-0 mx-auto">
                                                <Image src={code.qrCodeUrl} alt={`QR Code for ${code.product.name}`} width={180} height={180} className="rounded-md border p-2 bg-white"/>
                                            </div>
                                            <div className="flex-grow">
                                                <h4 className="font-bold text-lg mb-2">Product Details</h4>
                                                <Table>
                                                    <TableBody>
                                                        <TableRow>
                                                            <TableCell className="font-semibold">Name</TableCell>
                                                            <TableCell>{code.product.name}</TableCell>
                                                        </TableRow>
                                                        <TableRow>
                                                            <TableCell className="font-semibold">Price</TableCell>
                                                            <TableCell>₹{code.product.price.toFixed(2)}</TableCell>
                                                        </TableRow>
                                                        <TableRow>
                                                            <TableCell className="font-semibold">Category</TableCell>
                                                            <TableCell>{code.product.category}</TableCell>
                                                        </TableRow>
                                                          <TableRow>
                                                            <TableCell className="font-semibold">Sizes</TableCell>
                                                            <TableCell>{code.product.sizes.join(', ')}</TableCell>
                                                        </TableRow>
                                                    </TableBody>
                                                </Table>
                                                <div className="flex flex-wrap gap-2 mt-4">
                                                    <Button variant="outline" size="sm" onClick={() => {
                                                        const link = document.createElement('a');
                                                        link.href = code.qrCodeUrl;
                                                        link.download = `${code.product.name.replace(/\s+/g, '_').toLowerCase()}_qrcode.png`;
                                                        link.click();
                                                        toast.success("QR Code download started.");
                                                    }}>
                                                        Download QR Code
                                                    </Button>
                                                    <Button variant="outline" size="sm" onClick={() => handleShare(code)}>
                                                        <Share2 className="mr-2 h-4 w-4" />
                                                        Share QR Code
                                                    </Button>
                                                </div>
                                            </div>
                                        </div>
                                    </AccordionContent>
                                </AccordionItem>
                            ))}
                        </Accordion>
                    ) : (
                        <div className="text-center py-12 text-muted-foreground">
                            <QrCode className="mx-auto h-12 w-12 mb-4" />
                            <p>No QR codes generated yet.</p>
                            <p>Select a product and click "Generate" to create your first one.</p>
                        </div>
                    )}
                </CardContent>
            </Card>
        </div>
    );
}
    
