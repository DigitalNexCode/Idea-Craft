// src/ai/flows/refine-prompt-with-ai.ts
'use server';

/**
 * @fileOverview Refines a given prompt using AI to add more detail, examples, or context.
 *
 * - refinePromptWithAI - A function that refines a given prompt.
 * - RefinePromptWithAIInput - The input type for the refinePromptWithAI function.
 * - RefinePromptWithAIOutput - The return type for the refinePromptWithAI function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const RefinePromptWithAIInputSchema = z.object({
  originalPrompt: z.string().describe('The original prompt to be refined.'),
  additionalInstructions: z
    .string()
    .describe(
      'Instructions on how to refine the prompt, including what details, examples, or context to add.'
    ),
});
export type RefinePromptWithAIInput = z.infer<typeof RefinePromptWithAIInputSchema>;

const RefinePromptWithAIOutputSchema = z.object({
  refinedPrompt: z.string().describe('The refined prompt with added details, examples, or context.'),
});
export type RefinePromptWithAIOutput = z.infer<typeof RefinePromptWithAIOutputSchema>;

export async function refinePromptWithAI(input: RefinePromptWithAIInput): Promise<RefinePromptWithAIOutput> {
  return refinePromptWithAIFlow(input);
}

const refinePrompt = ai.definePrompt({
  name: 'refinePrompt',
  input: {schema: RefinePromptWithAIInputSchema},
  output: {schema: RefinePromptWithAIOutputSchema},
  prompt: `You are an AI prompt refinement expert.  Given the original prompt and the additional instructions, refine the original prompt to include the new instructions.

Original Prompt: {{{originalPrompt}}}

Additional Instructions: {{{additionalInstructions}}}

Refined Prompt:`,
});

const refinePromptWithAIFlow = ai.defineFlow(
  {
    name: 'refinePromptWithAIFlow',
    inputSchema: RefinePromptWithAIInputSchema,
    outputSchema: RefinePromptWithAIOutputSchema,
  },
  async input => {
    const {output} = await refinePrompt(input);
    return output!;
  }
);
