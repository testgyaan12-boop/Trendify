"use server";
/**
 * @fileOverview An AI agent that answers Islamic questions.
 *
 * - askImam - A function that handles answering a user's question.
 * - AskImamInput - The input type for the askImam function.
 * - AskImamOutput - The return type for the askImam function.
 */

import { ai } from "@/ai/genkit";
import { z } from "zod";

const AskImamInputSchema = z.object({
  question: z.string().describe("The user's question."),
});
export type AskImamInput = z.infer<typeof AskImamInputSchema>;

const AskImamOutputSchema = z.object({
  answer: z.string().describe("The answer to the user's question."),
  reference: z
    .string()
    .optional()
    .describe(
      "A reference from the Quran or Hadith to support the answer, if applicable."
    ),
});
export type AskImamOutput = z.infer<typeof AskImamOutputSchema>;

export async function askImam(input: AskImamInput): Promise<AskImamOutput> {
  return askImamFlow(input);
}

const prompt = ai.definePrompt({
  name: "askImamPrompt",
  input: { schema: AskImamInputSchema },
  output: { schema: AskImamOutputSchema },
  prompt: `You are an AI assistant designed to answer questions about Islam, acting as a knowledgeable Imam.
Your tone should be wise, compassionate, and understanding.
Answer the user's question based on Islamic teachings from the Quran and authentic Sunnah.
If the question is complex or sensitive, advise the user to consult a qualified local scholar.
If you can, provide a reference from the Quran or Hadith.

User's question: {{{question}}}`,
});

const askImamFlow = ai.defineFlow(
  {
    name: "askImamFlow",
    inputSchema: AskImamInputSchema,
    outputSchema: AskImamOutputSchema,
  },
  async (input) => {
    const { output } = await prompt(input);
    return output!;
  }
);
