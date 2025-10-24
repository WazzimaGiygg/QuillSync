'use server';

/**
 * @fileOverview An AI tool to refine HTML content for improved structure, semantics, and accessibility.
 *
 * - refineHtmlContent - A function that refines HTML content.
 * - RefineHtmlContentInput - The input type for the refineHtmlContent function.
 * - RefineHtmlContentOutput - The return type for the refineHtmlContent function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const RefineHtmlContentInputSchema = z.object({
  htmlContent: z.string().describe('The HTML content to be refined.'),
});
export type RefineHtmlContentInput = z.infer<typeof RefineHtmlContentInputSchema>;

const RefineHtmlContentOutputSchema = z.object({
  refinedHtmlContent: z.string().describe('The refined HTML content.'),
  suggestions: z.string().describe('Suggestions for improving the HTML content.'),
});
export type RefineHtmlContentOutput = z.infer<typeof RefineHtmlContentOutputSchema>;

export async function refineHtmlContent(input: RefineHtmlContentInput): Promise<RefineHtmlContentOutput> {
  return refineHtmlContentFlow(input);
}

const refineHtmlContentPrompt = ai.definePrompt({
  name: 'refineHtmlContentPrompt',
  input: {schema: RefineHtmlContentInputSchema},
  output: {schema: RefineHtmlContentOutputSchema},
  prompt: `You are an AI tool that refines HTML content to improve its structure, semantics, and accessibility.

  Given the following HTML content, please provide refined HTML content and suggestions for improvement.

  HTML Content: {{{htmlContent}}}

  Consider the following aspects:
  - Structure: Ensure the HTML is well-structured and follows best practices.
  - Semantics: Use appropriate semantic HTML elements to improve meaning and accessibility.
  - Accessibility: Ensure the HTML is accessible to users with disabilities.

  Refined HTML Content:
  <refined_html_content>
  
  Suggestions:
  <suggestions>`,
});

const refineHtmlContentFlow = ai.defineFlow(
  {
    name: 'refineHtmlContentFlow',
    inputSchema: RefineHtmlContentInputSchema,
    outputSchema: RefineHtmlContentOutputSchema,
  },
  async input => {
    const {output} = await refineHtmlContentPrompt(input);
    return output!;
  }
);
