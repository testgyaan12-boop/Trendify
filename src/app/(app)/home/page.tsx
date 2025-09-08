"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { useEffect, useState } from "react";
import { getIslamicContent, IslamicContent } from "@/ai/flows/islamic-content-flow";
import { Skeleton } from "@/components/ui/skeleton";

const prayerTimes = [
  { name: "Fajr", time: "5:00 AM" },
  { name: "Dhuhr", time: "1:00 PM" },
  { name: "Asr", time: "5:00 PM" },
  { name: "Maghrib", time: "7:30 PM" },
  { name: "Isha", time: "9:00 PM" },
];

export default function HomePage() {
  const [islamicContent, setIslamicContent] = useState<IslamicContent | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getIslamicContent().then(content => {
      setIslamicContent(content);
      setLoading(false);
    });
  }, []);

  return (
    <div className="space-y-6">
      <header className="space-y-2">
        <h1 className="text-4xl font-bold tracking-tight">
          Welcome to Furkaniya Masjid
        </h1>
        <p className="text-lg text-muted-foreground">
          Your center for community, prayer, and learning.
        </p>
      </header>

      <Card>
        <CardHeader>
          <CardTitle>Today's Prayer Times</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Prayer</TableHead>
                <TableHead className="text-right">Time</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {prayerTimes.map((prayer) => (
                <TableRow key={prayer.name}>
                  <TableCell className="font-medium">{prayer.name}</TableCell>
                  <TableCell className="text-right">{prayer.time}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
      
      <Card>
          <CardHeader>
              <CardTitle>Islamic Content</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {loading ? (
              <>
                <Skeleton className="h-6 w-1/4" />
                <Skeleton className="h-10 w-full" />
                <Skeleton className="h-6 w-1/4" />
                <Skeleton className="h-10 w-full" />
              </>
            ) : (
              <>
                <h3 className="font-semibold text-lg">Verse of the Day</h3>
                <blockquote className="border-l-4 border-primary pl-4 italic">
                  "{islamicContent?.verseOfTheDay.text}" ({islamicContent?.verseOfTheDay.reference})
                </blockquote>
                <h3 className="font-semibold text-lg">Hadith of the Day</h3>
                <blockquote className="border-l-4 border-primary pl-4 italic">
                  {islamicContent?.hadithOfTheDay.text} ({islamicContent?.hadithOfTheDay.reference})
                </blockquote>
              </>
            )}
          </CardContent>
      </Card>
    </div>
  );
}
