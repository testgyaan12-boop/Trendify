'use server';
/**
 * @fileOverview Generates a tailored diet plan based on user profile information.
 *
 * - generateTailoredDietPlan - A function that generates a diet plan based on user input.
 * - GenerateTailoredDietPlanInput - The input type for the generateTailoredDietPlan function.
 * - GenerateTailoredDietPlanOutput - The return type for the generateTailoredDietPlan function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateTailoredDietPlanInputSchema = z.object({
  age: z.number().describe('The age of the user in years.'),
  weight: z.number().describe('The weight of the user in kilograms.'),
  fitnessGoals: z.string().describe('The fitness goals of the user, e.g., lose weight, gain muscle, maintain fitness.'),
  dietaryRestrictions: z.string().optional().describe('Any dietary restrictions the user has, e.g., vegetarian, vegan, gluten-free.'),
  foodPreferences: z.string().optional().describe('The food preferences of the user, e.g., likes chicken, dislikes fish.'),
});
export type GenerateTailoredDietPlanInput = z.infer<typeof GenerateTailoredDietPlanInputSchema>;

const GenerateTailoredDietPlanOutputSchema = z.object({
  dietPlan: z.string().describe('A detailed diet plan tailored to the user, including macro and micro nutrient needs.'),
});
export type GenerateTailoredDietPlanOutput = z.infer<typeof GenerateTailoredDietPlanOutputSchema>;

export async function generateTailoredDietPlan(input: GenerateTailoredDietPlanInput): Promise<GenerateTailoredDietPlanOutput> {
  return generateTailoredDietPlanFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateTailoredDietPlanPrompt',
  input: {schema: GenerateTailoredDietPlanInputSchema},
  output: {schema: GenerateTailoredDietPlanOutputSchema},
  prompt: `You are a certified nutritionist tasked with creating a personalized diet plan for a user based on their profile.

  Consider the following information when generating the diet plan:

  Age: {{{age}}}
  Weight: {{{weight}}} kg
  Fitness Goals: {{{fitnessGoals}}}
  Dietary Restrictions: {{{dietaryRestrictions}}}
  Food Preferences: {{{foodPreferences}}}

  Create a detailed diet plan that includes macro and micro nutrient needs tailored to the user's profile and goals.  The diet plan should include example meals.
  `,
});

const generateTailoredDietPlanFlow = ai.defineFlow(
  {
    name: 'generateTailoredDietPlanFlow',
    inputSchema: GenerateTailoredDietPlanInputSchema,
    outputSchema: GenerateTailoredDietPlanOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
