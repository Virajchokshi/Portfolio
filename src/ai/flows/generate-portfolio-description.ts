'use server';

/**
 * @fileOverview AI flow to generate personalized portfolio descriptions.
 *
 * - generatePortfolioDescription - A function that generates a personalized portfolio description.
 * - GeneratePortfolioDescriptionInput - The input type for the generatePortfolioDescription function.
 * - GeneratePortfolioDescriptionOutput - The return type for the generatePortfolioDescription function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GeneratePortfolioDescriptionInputSchema = z.object({
  name: z.string().describe('The name of the portfolio owner.'),
  experience: z
    .string()
    .describe('A summary of the portfolio owner\'s work experience.'),
  skills: z.string().describe('A comma-separated list of the portfolio owner\'s skills.'),
  style: z
    .string()
    .optional()
    .default('professional')
    .describe('The desired style of the portfolio description (e.g., professional, creative, concise).'),
});
export type GeneratePortfolioDescriptionInput = z.infer<
  typeof GeneratePortfolioDescriptionInputSchema
>;

const GeneratePortfolioDescriptionOutputSchema = z.object({
  description: z.string().describe('The generated portfolio description.'),
});
export type GeneratePortfolioDescriptionOutput = z.infer<
  typeof GeneratePortfolioDescriptionOutputSchema
>;

export async function generatePortfolioDescription(
  input: GeneratePortfolioDescriptionInput
): Promise<GeneratePortfolioDescriptionOutput> {
  return generatePortfolioDescriptionFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generatePortfolioDescriptionPrompt',
  input: {schema: GeneratePortfolioDescriptionInputSchema},
  output: {schema: GeneratePortfolioDescriptionOutputSchema},
  prompt: `You are a professional copywriter specializing in crafting compelling portfolio descriptions.

  Given the following information about a person, generate a personalized portfolio description that highlights their skills and experience in a {{{style}}} tone.

  Name: {{{name}}}
  Experience: {{{experience}}}
  Skills: {{{skills}}}

  Write a concise and engaging description that captures their key strengths and accomplishments.
  `,
});

const generatePortfolioDescriptionFlow = ai.defineFlow(
  {
    name: 'generatePortfolioDescriptionFlow',
    inputSchema: GeneratePortfolioDescriptionInputSchema,
    outputSchema: GeneratePortfolioDescriptionOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
