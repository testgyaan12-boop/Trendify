"use client";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import Image from 'next/image';

export default function DonationsPage() {
  const weeklyGoal = 5000;
  const currentAmount = 3500;
  const progress = (currentAmount / weeklyGoal) * 100;

  return (
    <div className="space-y-6">
      <header>
        <h1 className="text-3xl font-bold tracking-tight">Donations</h1>
        <p className="text-muted-foreground">
          Support your Masjid and invest in your akhirah.
        </p>
      </header>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Donate Now</CardTitle>
            <CardDescription>
              Scan the QR code to make a secure donation.
            </CardDescription>
          </CardHeader>
          <CardContent className="flex flex-col items-center justify-center space-y-4">
            <Image 
                src="https://picsum.photos/250/250" 
                alt="Donation QR Code" 
                width={250} 
                height={250} 
                className="rounded-md"
                data-ai-hint="qr code"
            />
            <Button size="lg">Donate with Card</Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Weekly Donation Goal</CardTitle>
            <CardDescription>
              Help us reach our weekly target to maintain and improve the masjid services.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <Progress value={progress} />
            <div className="flex justify-between font-medium">
              <span>
                ${currentAmount.toLocaleString()}
              </span>
              <span>
                ${weeklyGoal.toLocaleString()}
              </span>
            </div>
            <p className="text-center text-sm text-muted-foreground">
                {progress.toFixed(0)}% of our weekly goal has been met. JazakAllah Khair!
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
