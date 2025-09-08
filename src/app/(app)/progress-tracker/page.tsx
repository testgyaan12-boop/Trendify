"use client";

import { useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { Line, LineChart, CartesianGrid, XAxis, YAxis, Tooltip } from "recharts";
import { format } from "date-fns";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { useToast } from "@/hooks/use-toast";
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart";

const progressFormSchema = z.object({
  weight: z.coerce.number().min(1, "Weight must be a positive number."),
});

type ProgressFormValues = z.infer<typeof progressFormSchema>;
type ProgressData = { date: string; weight: number };

const initialData: ProgressData[] = [
    { date: "2024-07-01", weight: 75 },
    { date: "2024-07-08", weight: 74.5 },
    { date: "2024-07-15", weight: 74 },
    { date: "2024-07-22", weight: 73 },
];

export default function ProgressTrackerPage() {
  const { toast } = useToast();
  const [progressData, setProgressData] = useState<ProgressData[]>(initialData);

  const form = useForm<ProgressFormValues>({
    resolver: zodResolver(progressFormSchema),
    defaultValues: {
      weight: progressData.length > 0 ? progressData[progressData.length - 1].weight : 70,
    },
  });

  function onSubmit(data: ProgressFormValues) {
    const today = format(new Date(), "yyyy-MM-dd");
    const newDataPoint = { date: today, weight: data.weight };

    // Update existing entry for today or add a new one
    setProgressData(prevData => {
        const existingIndex = prevData.findIndex(p => p.date === today);
        if (existingIndex !== -1) {
            const updatedData = [...prevData];
            updatedData[existingIndex] = newDataPoint;
            return updatedData;
        }
        return [...prevData, newDataPoint].sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
    });

    toast({
      title: "Progress Logged",
      description: `Your weight of ${data.weight}kg has been saved.`,
    });
    form.reset({weight: data.weight});
  }
  
  const chartConfig = {
      weight: {
          label: "Weight (kg)",
          color: "hsl(var(--primary))",
      },
  };

  return (
    <div className="space-y-6">
      <header>
        <h1 className="text-3xl font-bold tracking-tight">Progress Tracker</h1>
        <p className="text-muted-foreground">
          Log your workouts and meals to track your progress.
        </p>
      </header>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Weight Progress</CardTitle>
            <CardDescription>
              Here is a visual representation of your weight over time.
            </CardDescription>
          </CardHeader>
          <CardContent>
            {progressData.length > 1 ? (
              <ChartContainer config={chartConfig} className="h-[300px] w-full">
                <LineChart data={progressData} margin={{ left: 12, right: 12 }}>
                  <CartesianGrid vertical={false} />
                  <XAxis
                    dataKey="date"
                    tickLine={false}
                    axisLine={false}
                    tickMargin={8}
                    tickFormatter={(value) => format(new Date(value), "MMM d")}
                  />
                   <YAxis 
                    tickLine={false}
                    axisLine={false}
                    tickMargin={8}
                    domain={['dataMin - 2', 'dataMax + 2']}
                   />
                  <Tooltip
                    cursor={false}
                    content={<ChartTooltipContent indicator="dot" />}
                  />
                  <Line
                    dataKey="weight"
                    type="monotone"
                    stroke="hsl(var(--primary))"
                    strokeWidth={2}
                    dot={{
                      fill: "hsl(var(--primary))",
                    }}
                    activeDot={{
                      r: 6,
                    }}
                  />
                </LineChart>
              </ChartContainer>
            ) : (
                <div className="flex h-[300px] items-center justify-center text-muted-foreground">
                    Log at least two entries to see your progress chart.
                </div>
            )}
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Log Today's Weight</CardTitle>
            <CardDescription>
              Enter your current weight to update your progress.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                <FormField
                  control={form.control}
                  name="weight"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Weight (kg)</FormLabel>
                      <FormControl>
                        <Input type="number" step="0.1" placeholder="e.g., 70.5" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <Button type="submit" className="w-full">
                  Log Weight
                </Button>
              </form>
            </Form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
