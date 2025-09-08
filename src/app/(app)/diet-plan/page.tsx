"use client";

import { useState } from "react";
import { Loader2 } from "lucide-react";
import {
  generateTailoredDietPlan,
  type GenerateTailoredDietPlanOutput,
} from "@/ai/flows/generate-tailored-diet-plan";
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

export default function DietPlanPage() {
  const { profile } = useUserProfile();
  const { toast } = useToast();
  const [loading, setLoading] = useState(false);
  const [dietPlan, setDietPlan] =
    useState<GenerateTailoredDietPlanOutput | null>(null);

  const handleGeneratePlan = async () => {
    setLoading(true);
    setDietPlan(null);
    try {
      const result = await generateTailoredDietPlan({
        age: profile.age,
        weight: profile.weight,
        fitnessGoals: profile.fitnessGoals.replace("_", " "),
        dietaryRestrictions: profile.dietaryRestrictions,
        foodPreferences: profile.foodPreferences,
      });
      setDietPlan(result);
    } catch (error) {
      console.error("Failed to generate diet plan:", error);
      toast({
        variant: "destructive",
        title: "Error",
        description: "Failed to generate diet plan. Please try again.",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <header>
        <h1 className="text-3xl font-bold tracking-tight">Dynamic Diet Plan</h1>
        <p className="text-muted-foreground">
          Generate a diet plan tailored to your profile.
        </p>
      </header>

      <Card>
        <CardHeader>
          <CardTitle>Generate Your Plan</CardTitle>
          <CardDescription>
            Click the button below to generate a new diet plan based on your
            current profile settings.
          </CardDescription>
        </CardHeader>
        <CardFooter>
          <Button onClick={handleGeneratePlan} disabled={loading}>
            {loading ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Generating...
              </>
            ) : (
              "Generate Diet Plan"
            )}
          </Button>
        </CardFooter>
      </Card>

      {loading && (
        <div className="flex items-center justify-center rounded-lg border bg-card p-8">
          <Loader2 className="h-8 w-8 animate-spin text-primary" />
        </div>
      )}

      {dietPlan && (
        <Card>
          <CardHeader>
            <CardTitle>Your Personalized Diet Plan</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="prose prose-invert max-w-none whitespace-pre-wrap rounded-md bg-muted/50 p-4">
              {dietPlan.dietPlan}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
