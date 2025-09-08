"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Mic } from "lucide-react";

const sermons = [
    {
        title: "The Importance of Patience",
        speaker: "Imam John Doe",
        date: "2024-07-26",
        audioUrl: "#",
    },
    {
        title: "Lessons from Surah Al-Kahf",
        speaker: "Sheikh Jane Smith",
        date: "2024-07-19",
        audioUrl: "#",
    },
    {
        title: "Building a Strong Community",
        speaker: "Imam John Doe",
        date: "2024-07-12",
        audioUrl: "#",
    },
     {
        title: "The Power of Dua",
        speaker: "Ali Khan",
        date: "2024-07-05",
        audioUrl: "#",
    },
];


export default function SermonsPage() {
  return (
    <div className="space-y-6">
      <header>
        <h1 className="text-3xl font-bold tracking-tight">Sermons</h1>
        <p className="text-muted-foreground">
            Listen to recent sermons and lectures.
        </p>
      </header>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {sermons.map((sermon) => (
            <Card key={sermon.title}>
                <CardHeader>
                    <div className="flex items-center gap-4">
                        <div className="bg-primary text-primary-foreground p-3 rounded-md">
                            <Mic className="h-6 w-6" />
                        </div>
                        <div>
                            <CardTitle>{sermon.title}</CardTitle>
                            <p className="text-sm text-muted-foreground">{sermon.speaker} - {sermon.date}</p>
                        </div>
                    </div>
                </CardHeader>
                <CardContent>
                   <audio controls className="w-full">
                        <source src={sermon.audioUrl} type="audio/mpeg" />
                        Your browser does not support the audio element.
                    </audio>
                </CardContent>
            </Card>
        ))}
      </div>
    </div>
  );
}
