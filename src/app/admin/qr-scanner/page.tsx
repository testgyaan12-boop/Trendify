
"use client";

import { useState, useRef, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { toast } from "sonner";
import jsQR from "jsqr";
import { Camera, CameraOff, Loader2, ScanLine, RefreshCw, Upload } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

interface ScannedProduct {
    id: number;
    name: string;
    price: number;
    category: string;
    scannedAt: string; // Store as ISO string
}

const LOCAL_STORAGE_KEY = 'scannedQRCodes';

export default function QrScannerPage() {
    const videoRef = useRef<HTMLVideoElement>(null);
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const fileInputRef = useRef<HTMLInputElement>(null);
    const [scannedData, setScannedData] = useState<ScannedProduct[]>([]);
    const [hasCameraPermission, setHasCameraPermission] = useState<boolean | null>(null);
    const [isScanning, setIsScanning] = useState<boolean>(false);
    const [isCameraLoading, setIsCameraLoading] = useState<boolean>(true);
    const animationFrameId = useRef<number>();

     useEffect(() => {
        try {
            const storedScans = localStorage.getItem(LOCAL_STORAGE_KEY);
            if (storedScans) {
                setScannedData(JSON.parse(storedScans));
            }
        } catch (error) {
            console.error("Failed to load scanned data from local storage", error);
            toast.error("Could not load previously scanned items.");
        }
    }, []);

    useEffect(() => {
        // This effect runs only when scannedData changes OR when the page unloads with no data (to clear it)
        const handleBeforeUnload = () => {
            if (scannedData.length === 0) {
                 localStorage.removeItem(LOCAL_STORAGE_KEY);
            }
        };

        window.addEventListener('beforeunload', handleBeforeUnload);

        try {
            if (scannedData.length > 0) {
                localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(scannedData));
            } else {
                // If the array becomes empty, remove it from local storage
                if (localStorage.getItem(LOCAL_STORAGE_KEY)) {
                     localStorage.removeItem(LOCAL_STORAGE_KEY);
                }
            }
        } catch (error) {
            console.error("Failed to save scanned data to local storage", error);
        }

        return () => {
            window.removeEventListener('beforeunload', handleBeforeUnload);
        };
    }, [scannedData]);


    const initializeCamera = async () => {
        setIsCameraLoading(true);
        setHasCameraPermission(null);

        if (videoRef.current && videoRef.current.srcObject) {
            const stream = videoRef.current.srcObject as MediaStream;
            stream.getTracks().forEach(track => track.stop());
        }

        try {
            if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
                throw new Error("Camera API not supported in this browser.");
            }
            const stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: "environment" } });
            setHasCameraPermission(true);
            if (videoRef.current) {
                videoRef.current.srcObject = stream;
            }
        } catch (error) {
            console.error("Error accessing camera:", error);
            setHasCameraPermission(false);
            toast.error("Camera access denied. Please enable camera permissions in your browser settings.");
        } finally {
            setIsCameraLoading(false);
        }
    };

    useEffect(() => {
        initializeCamera();
        
        return () => {
            if (animationFrameId.current) {
                cancelAnimationFrame(animationFrameId.current);
            }
            if (videoRef.current && videoRef.current.srcObject) {
                const stream = videoRef.current.srcObject as MediaStream;
                stream.getTracks().forEach(track => track.stop());
            }
        }
    }, []);

    const processQrCodeData = (data: string) => {
        try {
            const parsedData = JSON.parse(data);
            if(parsedData.id && parsedData.name && parsedData.price) {
                if(!scannedData.some(p => p.id === parsedData.id)) {
                    const newScannedProduct: ScannedProduct = {
                        ...parsedData,
                        scannedAt: new Date().toISOString(),
                    };
                    setScannedData(prev => [newScannedProduct, ...prev]);
                    toast.success(`Scanned: ${parsedData.name}`);
                    return true;
                } else {
                    toast.info(`Already scanned: ${parsedData.name}`);
                }
            }
        } catch (e) {
           if(!scannedData.some(p => p.name === data)) {
               const newScannedProduct: ScannedProduct = {
                   id: Math.random(),
                   name: data,
                   price: 0,
                   category: 'Unknown',
                   scannedAt: new Date().toISOString()
               }
               setScannedData(prev => [newScannedProduct, ...prev]);
               toast.info(`Scanned: ${data}`);
               return true;
           } else {
                toast.info(`Already scanned: ${data}`);
           }
        }
        return false;
    }

    const tick = () => {
        if (videoRef.current && videoRef.current.readyState === videoRef.current.HAVE_ENOUGH_DATA && canvasRef.current) {
            const video = videoRef.current;
            const canvas = canvasRef.current;
            const ctx = canvas.getContext("2d");

            if (ctx) {
                canvas.height = video.videoHeight;
                canvas.width = video.videoWidth;
                ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
                const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
                const code = jsQR(imageData.data, imageData.width, imageData.height, {
                    inversionAttempts: "dontInvert",
                });

                if (code) {
                   if(processQrCodeData(code.data)){
                        stopScanning(); // Stop after a successful scan
                   }
                }
            }
        }
        if (isScanning) {
           animationFrameId.current = requestAnimationFrame(tick);
        }
    };

    const startScanning = () => {
        if (!hasCameraPermission) {
            toast.error("Cannot start scanning without camera permission.");
            return;
        }
        setIsScanning(true);
        animationFrameId.current = requestAnimationFrame(tick);
        toast.info("Scanning started...");
    };

    const stopScanning = () => {
        setIsScanning(false);
        if (animationFrameId.current) {
            cancelAnimationFrame(animationFrameId.current);
        }
        toast.info("Scanning stopped.");
    };

     const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0];
        if (!file) return;

        const reader = new FileReader();
        reader.onload = (e) => {
            const img = new Image();
            img.onload = () => {
                const canvas = canvasRef.current;
                if (!canvas) return;
                const ctx = canvas.getContext('2d');
                if (!ctx) return;

                canvas.width = img.width;
                canvas.height = img.height;
                ctx.drawImage(img, 0, 0, img.width, img.height);
                const imageData = ctx.getImageData(0, 0, img.width, img.height);
                const code = jsQR(imageData.data, imageData.width, imageData.height);

                if (code) {
                    processQrCodeData(code.data);
                } else {
                    toast.error("No QR code found in the image.");
                }
            };
            img.src = e.target?.result as string;
        };
        reader.readAsDataURL(file);
    };


    return (
        <div className="flex-grow p-4 md:p-8">
            <h1 className="text-3xl font-bold mb-8">QR Code Scanner</h1>

            <Card className="mb-8">
                <CardHeader>
                    <CardTitle>Camera View</CardTitle>
                    <CardDescription>Position a QR code within the frame to scan it, or upload an image.</CardDescription>
                </CardHeader>
                <CardContent>
                    <div className="relative aspect-video w-full max-w-2xl mx-auto bg-muted rounded-md overflow-hidden border">
                        <video ref={videoRef} className="w-full h-full object-cover" autoPlay playsInline muted />
                        <canvas ref={canvasRef} style={{ display: 'none' }} />

                        {isCameraLoading && (
                            <div className="absolute inset-0 flex items-center justify-center bg-black/50">
                                <Loader2 className="h-8 w-8 animate-spin text-white" />
                            </div>
                        )}

                        {hasCameraPermission === false && !isCameraLoading && (
                             <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/50 text-white p-4">
                                <CameraOff className="h-12 w-12 mb-4"/>
                                <p className="font-semibold text-lg text-center">Camera Access Denied</p>
                                <p className="text-center text-sm">Please enable camera permissions in your browser settings or reload the camera.</p>
                            </div>
                        )}
                         {isScanning && hasCameraPermission && (
                            <div className="absolute inset-2 border-4 border-dashed border-primary/50 rounded-lg" />
                        )}
                    </div>
                     <div className="mt-4 flex flex-wrap justify-center gap-4">
                        <Button onClick={startScanning} disabled={isScanning || !hasCameraPermission}>
                            <Camera className="mr-2 h-4 w-4" /> Start Scan
                        </Button>
                        <Button onClick={stopScanning} disabled={!isScanning} variant="destructive">
                             <CameraOff className="mr-2 h-4 w-4" /> Stop Scan
                        </Button>
                        <Button onClick={initializeCamera} disabled={isCameraLoading} variant="outline">
                            <RefreshCw className="mr-2 h-4 w-4" /> Reload Camera
                        </Button>
                        <Input type="file" accept="image/*" ref={fileInputRef} onChange={handleFileChange} className="hidden" id="qr-upload-input" />
                        <Button asChild variant="outline">
                            <Label htmlFor="qr-upload-input" className="cursor-pointer">
                                <Upload className="mr-2 h-4 w-4" /> Upload Image
                            </Label>
                        </Button>
                    </div>
                </CardContent>
            </Card>

            <Card>
                <CardHeader>
                    <CardTitle>Scanned Products</CardTitle>
                    <CardDescription>A list of products you've scanned.</CardDescription>
                </CardHeader>
                <CardContent>
                    {scannedData.length > 0 ? (
                        <div className="overflow-x-auto">
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>Product Name</TableHead>
                                    <TableHead>Category</TableHead>
                                    <TableHead className="text-right">Price</TableHead>
                                    <TableHead>Scanned At</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {scannedData.map((item, index) => (
                                    <TableRow key={`${item.id}-${index}`}>
                                        <TableCell className="font-medium">{item.name}</TableCell>
                                        <TableCell>{item.category}</TableCell>
                                        <TableCell className="text-right">₹{item.price > 0 ? item.price.toFixed(2) : "N/A"}</TableCell>
                                        <TableCell>{new Date(item.scannedAt).toLocaleTimeString()}</TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                        </div>
                    ) : (
                         <div className="text-center py-12 text-muted-foreground">
                            <ScanLine className="mx-auto h-12 w-12 mb-4" />
                            <p>No products scanned yet.</p>
                            <p>Start scanning or upload an image to add products to this list.</p>
                        </div>
                    )}
                </CardContent>
            </Card>
        </div>
    );
}

    