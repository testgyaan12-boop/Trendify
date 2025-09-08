"use client";

import { useState } from "react";
import { Loader2 } from "lucide-react";
import {
  suggestExerciseRoutines,
  type SuggestExerciseRoutinesOutput,
} from "@/ai/flows/suggest-exercise-routines";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { useUserProfile } from "@/contexts/user-profile-context";
import { useToast } from "@/hooks/use-toast";
import Link from "next/link";

export default function ExerciseRoutinePage() {
  const { profile } = useUserProfile();
  const { toast } = useToast();
  const [loading, setLoading] = useState(false);
  const [routine, setRoutine] =
    useState<SuggestExerciseRoutinesOutput | null>(null);

  const handleGenerateRoutine = async () => {
    setLoading(true);
    setRoutine(null);
    try {
      const result = await suggestExerciseRoutines({
        age: profile.age,
        weight: profile.weight,
        fitnessGoals: profile.fitnessGoals.replace("_", " "),
        experienceLevel: profile.experienceLevel,
        availableEquipment: profile.availableEquipment,
        workoutPreferences: profile.workoutPreferences,
      });
      setRoutine(result);
    } catch (error) {
      console.error("Failed to generate exercise routine:", error);
      toast({
        variant: "destructive",
        title: "Error",
        description: "Failed to generate exercise routine. Please try again.",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <header>
        <h1 className="text-3xl font-bold tracking-tight">
          Custom Exercise Routine
        </h1>
        <p className="text-muted-foreground">
          Generate an exercise routine that fits your goals and preferences.
        </p>
      </header>
      <Card>
        <CardHeader>
          <CardTitle>Generate Your Routine</CardTitle>
          <CardDescription>
            Click the button to build a workout plan based on your profile.
          </CardDescription>
        </CardHeader>
        <CardFooter>
          <Button onClick={handleGenerateRoutine} disabled={loading}>
            {loading ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Generating...
              </>
            ) : (
              "Generate Exercise Routine"
            )}
          </Button>
        </CardFooter>
      </Card>

      {loading && (
        <div className="flex items-center justify-center rounded-lg border bg-card p-8">
          <Loader2 className="h-8 w-8 animate-spin text-primary" />
        </div>
      )}

      {routine && (
        <Card>
          <CardHeader>
            <CardTitle>{routine.routineName}</CardTitle>
            <CardDescription>{routine.description}</CardDescription>
          </CardHeader>
          <CardContent>
            <Accordion type="single" collapsible className="w-full">
              {routine.exercises.map((exercise, index) => (
                <AccordionItem value={`item-${index}`} key={index}>
                  <AccordionTrigger>
                    <div className="flex w-full items-center justify-between pr-4">
                      <span className="font-medium">{exercise.name}</span>
                      <span className="text-sm text-muted-foreground">
                        {exercise.sets} sets x {exercise.reps} reps
                      </span>
                    </div>
                  </AccordionTrigger>
                  <AccordionContent>
                    <div className="prose prose-invert max-w-none space-y-2 px-1">
                      <p>{exercise.instructions}</p>
                      {exercise.videoUrl && (
                        <Button variant="link" asChild className="p-0">
                          <Link
                            href={exercise.videoUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            Watch Video
                          </Link>
                        </Button>
                      )}
                    </div>
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </CardContent>
        </Card>
      </Card>
      )}
    </div>
  );
}
