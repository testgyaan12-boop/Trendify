"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";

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
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { useUserProfile } from "@/contexts/user-profile-context";

const profileFormSchema = z.object({
  age: z.coerce.number().min(1, "Age is required."),
  weight: z.coerce.number().min(1, "Weight is required."),
  fitnessGoals: z.enum(["weight_loss", "muscle_gain", "general_fitness"]),
  experienceLevel: z.enum(["beginner", "intermediate", "advanced"]),
  dietaryRestrictions: z.string().optional(),
  foodPreferences: z.string().optional(),
  availableEquipment: z.string().optional(),
  workoutPreferences: z.string().optional(),
});

type ProfileFormValues = z.infer<typeof profileFormSchema>;

export default function DashboardPage() {
  const { profile, setProfile } = useUserProfile();
  const { toast } = useToast();

  const form = useForm<ProfileFormValues>({
    resolver: zodResolver(profileFormSchema),
    defaultValues: {
      ...profile,
      dietaryRestrictions: profile.dietaryRestrictions || "",
      foodPreferences: profile.foodPreferences || "",
      availableEquipment: profile.availableEquipment || "",
      workoutPreferences: profile.workoutPreferences || "",
    },
    mode: "onChange",
  });

  function onSubmit(data: ProfileFormValues) {
    setProfile({
        ...data,
        dietaryRestrictions: data.dietaryRestrictions ?? "",
        foodPreferences: data.foodPreferences ?? "",
        availableEquipment: data.availableEquipment ?? "",
        workoutPreferences: data.workoutPreferences ?? "",
    });
    toast({
      title: "Profile Updated",
      description: "Your personal information has been saved.",
    });
  }

  return (
    <div className="space-y-6">
      <header>
        <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
        <p className="text-muted-foreground">
          Update your profile to get personalized recommendations.
        </p>
      </header>
      <Card>
        <CardHeader>
          <CardTitle>Your Profile</CardTitle>
          <CardDescription>
            This information will be used to generate your personalized diet and
            exercise plans.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
              <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
                <FormField
                  control={form.control}
                  name="age"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Age</FormLabel>
                      <FormControl>
                        <Input type="number" placeholder="e.g., 30" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="weight"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Weight (kg)</FormLabel>
                      <FormControl>
                        <Input type="number" placeholder="e.g., 70" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="fitnessGoals"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Fitness Goal</FormLabel>
                      <Select
                        onValueChange={field.onChange}
                        defaultValue={field.value}
                      >
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder="Select your primary goal" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          <SelectItem value="weight_loss">Weight Loss</SelectItem>
                          <SelectItem value="muscle_gain">Muscle Gain</SelectItem>
                          <SelectItem value="general_fitness">General Fitness</SelectItem>
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                 <FormField
                  control={form.control}
                  name="experienceLevel"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Experience Level</FormLabel>
                      <Select
                        onValueChange={field.onChange}
                        defaultValue={field.value}
                      >
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder="Select your experience level" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          <SelectItem value="beginner">Beginner</SelectItem>
                          <SelectItem value="intermediate">Intermediate</SelectItem>
                          <SelectItem value="advanced">Advanced</SelectItem>
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <div className="md:col-span-2">
                   <FormField
                    control={form.control}
                    name="dietaryRestrictions"
                    render={({ field }) => (
                        <FormItem>
                        <FormLabel>Dietary Restrictions</FormLabel>
                        <FormControl>
                            <Textarea placeholder="e.g., Vegetarian, Gluten-Free" {...field} />
                        </FormControl>
                        <FormDescription>List any dietary restrictions you have.</FormDescription>
                        <FormMessage />
                        </FormItem>
                    )}
                    />
                </div>
                <div className="md:col-span-2">
                   <FormField
                    control={form.control}
                    name="foodPreferences"
                    render={({ field }) => (
                        <FormItem>
                        <FormLabel>Food Preferences</FormLabel>
                        <FormControl>
                            <Textarea placeholder="e.g., I love chicken, I dislike fish." {...field} />
                        </FormControl>
                        <FormDescription>List foods you like or dislike.</FormDescription>
                        <FormMessage />
                        </FormItem>
                    )}
                    />
                </div>
                 <div className="md:col-span-2">
                   <FormField
                    control={form.control}
                    name="availableEquipment"
                    render={({ field }) => (
                        <FormItem>
                        <FormLabel>Available Equipment</FormLabel>
                        <FormControl>
                            <Textarea placeholder="e.g., Dumbbells, resistance bands, full gym access" {...field} />
                        </FormControl>
                        <FormDescription>List the fitness equipment you have access to.</FormDescription>
                        <FormMessage />
                        </FormItem>
                    )}
                    />
                </div>
                 <div className="md:col-span-2">
                   <FormField
                    control={form.control}
                    name="workoutPreferences"
                    render={({ field }) => (
                        <FormItem>
                        <FormLabel>Workout Preferences</FormLabel>
                        <FormControl>
                            <Textarea placeholder="e.g., Cardio, strength training, yoga" {...field} />
                        </FormControl>
                        <FormDescription>What kind of workouts do you enjoy?</FormDescription>
                        <FormMessage />
                        </FormItem>
                    )}
                    />
                </div>
              </div>

              <Button type="submit">Update Profile</Button>
            </form>
          </Form>
        </CardContent>
      </Card>
    </div>
  );
}
