"use server";
/**
 * @fileOverview Provides a flow to get daily Islamic content.
 *
 * - getIslamicContent - A function that returns a verse of the day and a hadith of the day.
 * - IslamicContent - The return type for the getIslamicContent function.
 */

import { ai } from "@/ai/genkit";
import { z } from "zod";

const IslamicContentSchema = z.object({
  verseOfTheDay: z.object({
    text: z.string().describe("The text of the verse."),
    reference: z.string().describe("The reference of the verse (e.g., Quran 2:255)."),
  }),
  hadithOfTheDay: z.object({
    text: z.string().describe("The text of the hadith."),
    reference: z.string().describe("The reference of the hadith (e.g., Bukhari)."),
  }),
});

export type IslamicContent = z.infer<typeof IslamicContentSchema>;

export async function getIslamicContent(): Promise<IslamicContent> {
  return islamicContentFlow();
}

const islamicContentFlow = ai.defineFlow(
  {
    name: "islamicContentFlow",
    outputSchema: IslamicContentSchema,
  },
  async () => {
    const { output } = await ai.generate({
      prompt: "Provide a random verse from the Quran and a random hadith. They should be inspiring and easy to understand for a general audience.",
      output: {
        schema: IslamicContentSchema,
      },
    });
    return output!;
  }
);
