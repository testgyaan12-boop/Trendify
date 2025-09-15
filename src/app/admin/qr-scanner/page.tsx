
"use client";

import { useState, useRef, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert-dialog";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { toast } from "sonner";
import jsQR from "jsqr";
import { Camera, CameraOff, Loader2, ScanLine } from "lucide-react";

interface ScannedProduct {
    id: number;
    name: string;
    price: number;
    category: string;
    scannedAt: Date;
}

export default function QrScannerPage() {
    const videoRef = useRef<HTMLVideoElement>(null);
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const [scannedData, setScannedData] = useState<ScannedProduct[]>([]);
    const [hasCameraPermission, setHasCameraPermission] = useState<boolean | null>(null);
    const [isScanning, setIsScanning] = useState<boolean>(false);
    const animationFrameId = useRef<number>();

    useEffect(() => {
        const getCameraPermission = async () => {
            try {
                // Check for mediaDevices support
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
            }
        };

        getCameraPermission();
        
        return () => {
            // Stop scanning and camera stream when component unmounts
             if (animationFrameId.current) {
                cancelAnimationFrame(animationFrameId.current);
            }
            if (videoRef.current && videoRef.current.srcObject) {
                const stream = videoRef.current.srcObject as MediaStream;
                stream.getTracks().forEach(track => track.stop());
            }
        }
    }, []);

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
                    try {
                        const parsedData = JSON.parse(code.data);
                        if(parsedData.id && parsedData.name && parsedData.price) {
                            // Check if already scanned to avoid duplicates
                            if(!scannedData.some(p => p.id === parsedData.id)) {
                                const newScannedProduct: ScannedProduct = {
                                    ...parsedData,
                                    scannedAt: new Date(),
                                };
                                setScannedData(prev => [newScannedProduct, ...prev]);
                                toast.success(`Scanned: ${parsedData.name}`);
                            }
                        }
                    } catch (e) {
                       // Not a JSON QR code, just show the raw data
                       if(!scannedData.some(p => p.name === code.data)) {
                           const newScannedProduct: ScannedProduct = {
                               id: Math.random(),
                               name: code.data,
                               price: 0,
                               category: 'Unknown',
                               scannedAt: new Date()
                           }
                           setScannedData(prev => [newScannedProduct, ...prev]);
                           toast.info(`Scanned: ${code.data}`);
                       }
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

    return (
        <div className="flex-grow p-4 md:p-8">
            <h1 className="text-3xl font-bold mb-8">QR Code Scanner</h1>

            <Card className="mb-8">
                <CardHeader>
                    <CardTitle>Camera View</CardTitle>
                    <CardDescription>Position a QR code within the frame to scan it.</CardDescription>
                </CardHeader>
                <CardContent>
                    <div className="relative aspect-video w-full max-w-2xl mx-auto bg-muted rounded-md overflow-hidden border">
                        <video ref={videoRef} className="w-full h-full object-cover" autoPlay playsInline muted />
                        <canvas ref={canvasRef} style={{ display: 'none' }} />

                        {hasCameraPermission === null && (
                            <div className="absolute inset-0 flex items-center justify-center bg-black/50">
                                <Loader2 className="h-8 w-8 animate-spin text-white" />
                            </div>
                        )}

                        {hasCameraPermission === false && (
                             <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/50 text-white p-4">
                                <CameraOff className="h-12 w-12 mb-4"/>
                                <p className="font-semibold text-lg text-center">Camera Access Denied</p>
                                <p className="text-center text-sm">Please enable camera permissions in your browser settings to use this feature.</p>
                            </div>
                        )}
                         {isScanning && hasCameraPermission && (
                            <div className="absolute inset-2 border-4 border-dashed border-primary/50 rounded-lg" />
                        )}
                    </div>
                     <div className="mt-4 flex justify-center gap-4">
                        <Button onClick={startScanning} disabled={isScanning || !hasCameraPermission}>
                            <Camera className="mr-2 h-4 w-4" /> Start Scan
                        </Button>
                        <Button onClick={stopScanning} disabled={!isScanning} variant="destructive">
                             <CameraOff className="mr-2 h-4 w-4" /> Stop Scan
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
                                {scannedData.map((item) => (
                                    <TableRow key={item.id}>
                                        <TableCell className="font-medium">{item.name}</TableCell>
                                        <TableCell>{item.category}</TableCell>
                                        <TableCell className="text-right">₹{item.price.toFixed(2)}</TableCell>
                                        <TableCell>{item.scannedAt.toLocaleTimeString()}</TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                        </div>
                    ) : (
                         <div className="text-center py-12 text-muted-foreground">
                            <ScanLine className="mx-auto h-12 w-12 mb-4" />
                            <p>No products scanned yet.</p>
                            <p>Start scanning to add products to this list.</p>
                        </div>
                    )}
                </CardContent>
            </Card>
        </div>
    );
}
