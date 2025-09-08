// src/ai/flows/suggest-exercise-routines.ts
'use server';

/**
 * @fileOverview This file defines a Genkit flow for suggesting exercise routines tailored to a user's profile.
 *
 * It includes:
 * - `suggestExerciseRoutines`: An async function that takes user profile data and returns a tailored exercise routine.
 * - `SuggestExerciseRoutinesInput`: The input type for the `suggestExerciseRoutines` function, defining the user's profile.
 * - `SuggestExerciseRoutinesOutput`: The output type, providing a structured exercise routine with exercises, sets, reps, and instructions.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SuggestExerciseRoutinesInputSchema = z.object({
  age: z.number().describe('The age of the user.'),
  weight: z.number().describe('The weight of the user in kilograms.'),
  fitnessGoals: z.string().describe('The fitness goals of the user, e.g., weight loss, muscle gain, general fitness.'),
  experienceLevel: z.string().describe('The experience level of the user, e.g., beginner, intermediate, advanced.'),
  availableEquipment: z.string().describe('The equipment available to the user, e.g., dumbbells, resistance bands, gym access.'),
  workoutPreferences: z.string().describe('The workout preferences of the user, e.g., cardio, strength training, yoga.'),
});

export type SuggestExerciseRoutinesInput = z.infer<typeof SuggestExerciseRoutinesInputSchema>;

const SuggestExerciseRoutinesOutputSchema = z.object({
  routineName: z.string().describe('The name of the exercise routine.'),
  description: z.string().describe('A brief description of the exercise routine.'),
  exercises: z.array(
    z.object({
      name: z.string().describe('The name of the exercise.'),
      sets: z.number().describe('The number of sets for the exercise.'),
      reps: z.number().describe('The number of repetitions for the exercise.'),
      instructions: z.string().describe('Instructions on how to perform the exercise correctly.'),
      videoUrl: z.string().optional().describe('A URL to a video demonstrating the exercise.'),
    })
  ).describe('A list of exercises in the routine.'),
});

export type SuggestExerciseRoutinesOutput = z.infer<typeof SuggestExerciseRoutinesOutputSchema>;

export async function suggestExerciseRoutines(input: SuggestExerciseRoutinesInput): Promise<SuggestExerciseRoutinesOutput> {
  return suggestExerciseRoutinesFlow(input);
}

const prompt = ai.definePrompt({
  name: 'suggestExerciseRoutinesPrompt',
  input: {schema: SuggestExerciseRoutinesInputSchema},
  output: {schema: SuggestExerciseRoutinesOutputSchema},
  prompt: `You are a personal fitness trainer who will suggest an exercise routine based on the user's profile.

  Consider the following information about the user:
  - Age: {{{age}}}
  - Weight: {{{weight}}} kg
  - Fitness Goals: {{{fitnessGoals}}}
  - Experience Level: {{{experienceLevel}}}
  - Available Equipment: {{{availableEquipment}}}
  - Workout Preferences: {{{workoutPreferences}}}

  Suggest an exercise routine that is tailored to the user's profile. Include a variety of exercises, sets, reps, instructions, and video URLs where available.

  The exercise routine should be structured as follows:
  {
    "routineName": "Name of the Routine",
    "description": "Brief description of the routine",
    "exercises": [
      {
        "name": "Exercise Name",
        "sets": Number of sets,
        "reps": Number of reps,
        "instructions": "Instructions on how to perform the exercise",
        "videoUrl": "URL to a video demonstrating the exercise (optional)"
      }
    ]
  }
  `,
});

const suggestExerciseRoutinesFlow = ai.defineFlow(
  {
    name: 'suggestExerciseRoutinesFlow',
    inputSchema: SuggestExerciseRoutinesInputSchema,
    outputSchema: SuggestExerciseRoutinesOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
