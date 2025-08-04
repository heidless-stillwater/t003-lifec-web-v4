'use server';

/**
 * @fileOverview Generates AI-driven coaching tips based on best practices.
 *
 * - generateCoachingTips - A function that calls the generateCoachingTipsFlow to provide users with coaching insights.
 * - GenerateCoachingTipsInput - The input type for the generateCoachingTips function.
 * - GenerateCoachingTipsOutput - The return type for the generateCoachingTips function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateCoachingTipsInputSchema = z.object({
  topic: z.string().describe('The specific coaching topic to generate tips for.'),
  userContext: z
    .string()
    .optional()
    .describe('Optional context about the user receiving the coaching tips.'),
});

export type GenerateCoachingTipsInput = z.infer<
  typeof GenerateCoachingTipsInputSchema
>;

const GenerateCoachingTipsOutputSchema = z.object({
  tips: z.array(z.string()).describe('A list of AI-generated coaching tips.'),
});

export type GenerateCoachingTipsOutput = z.infer<
  typeof GenerateCoachingTipsOutputSchema
>;

export async function generateCoachingTips(
  input: GenerateCoachingTipsInput
): Promise<GenerateCoachingTipsOutput> {
  return generateCoachingTipsFlow(input);
}

const coachingTipsPrompt = ai.definePrompt({
  name: 'coachingTipsPrompt',
  input: {schema: GenerateCoachingTipsInputSchema},
  output: {schema: GenerateCoachingTipsOutputSchema},
  prompt: `You are an AI-powered coaching assistant. Your task is to provide pro tips based on coaching best practices.

  Topic: {{{topic}}}
  {{#if userContext}}
  User Context: {{{userContext}}}
  {{/if}}

  Provide 3 actionable coaching tips related to the topic.
  Format the output as a JSON array of strings.`,
});

const generateCoachingTipsFlow = ai.defineFlow(
  {
    name: 'generateCoachingTipsFlow',
    inputSchema: GenerateCoachingTipsInputSchema,
    outputSchema: GenerateCoachingTipsOutputSchema,
  },
  async input => {
    const {output} = await coachingTipsPrompt(input);
    return output!;
  }
);
