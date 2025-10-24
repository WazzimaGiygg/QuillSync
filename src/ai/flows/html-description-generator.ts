'use server';

/**
 * @fileOverview Generates a description of an HTML document using GenAI.
 *
 * - generateHtmlDescription - A function that generates a description of the HTML.
 * - HtmlDescriptionGeneratorInput - The input type for the generateHtmlDescription function.
 * - HtmlDescriptionGeneratorOutput - The return type for the generateHtmlDescription function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const HtmlDescriptionGeneratorInputSchema = z.object({
  html: z.string().describe('The HTML content to describe.'),
});

export type HtmlDescriptionGeneratorInput = z.infer<typeof HtmlDescriptionGeneratorInputSchema>;

const HtmlDescriptionGeneratorOutputSchema = z.object({
  description: z.string().describe('A description of the HTML content.'),
});

export type HtmlDescriptionGeneratorOutput = z.infer<typeof HtmlDescriptionGeneratorOutputSchema>;

export async function generateHtmlDescription(input: HtmlDescriptionGeneratorInput): Promise<HtmlDescriptionGeneratorOutput> {
  return htmlDescriptionGeneratorFlow(input);
}

const prompt = ai.definePrompt({
  name: 'htmlDescriptionGeneratorPrompt',
  input: {schema: HtmlDescriptionGeneratorInputSchema},
  output: {schema: HtmlDescriptionGeneratorOutputSchema},
  prompt: `You are an expert at understanding HTML documents.  You will be given an HTML document, and you will generate a short description of the purpose of the HTML document.

HTML:
{{html}}`,
});

const htmlDescriptionGeneratorFlow = ai.defineFlow(
  {
    name: 'htmlDescriptionGeneratorFlow',
    inputSchema: HtmlDescriptionGeneratorInputSchema,
    outputSchema: HtmlDescriptionGeneratorOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
