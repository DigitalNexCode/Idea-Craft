'use server';

/**
 * @fileOverview A flow for generating a detailed prompt for a mobile app or website idea.
 *
 * - generateDetailedPrompt - A function that generates a detailed prompt for a mobile app or website idea.
 * - GenerateDetailedPromptInput - The input type for the generateDetailedPrompt function.
 * - GenerateDetailedPromptOutput - The return type for the generateDetailedPrompt function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateDetailedPromptInputSchema = z.object({
  projectType: z.enum(['Mobile App', 'Website']).describe('The type of project (Mobile App or Website).'),
  idea: z.string().describe('The user provided idea for the mobile app or website.'),
});
export type GenerateDetailedPromptInput = z.infer<typeof GenerateDetailedPromptInputSchema>;

const GenerateDetailedPromptOutputSchema = z.object({
  prompt: z.string().describe('The generated detailed prompt.'),
});
export type GenerateDetailedPromptOutput = z.infer<typeof GenerateDetailedPromptOutputSchema>;

export async function generateDetailedPrompt(input: GenerateDetailedPromptInput): Promise<GenerateDetailedPromptOutput> {
  return generateDetailedPromptFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateDetailedPromptPrompt',
  input: {schema: GenerateDetailedPromptInputSchema},
  output: {schema: GenerateDetailedPromptOutputSchema},
  prompt: `You are an expert prompt engineer specializing in generating detailed prompts for mobile app and website development.

  Based on the user's idea and project type, generate a comprehensive and clear prompt that can be used as a starting point for the project.
  The prompt should include specific details about the project, such as target audience, key features, and desired outcomes.

  Project Type: {{{projectType}}}
  Idea: {{{idea}}}
  `,
});

const generateDetailedPromptFlow = ai.defineFlow(
  {
    name: 'generateDetailedPromptFlow',
    inputSchema: GenerateDetailedPromptInputSchema,
    outputSchema: GenerateDetailedPromptOutputSchema,
  },
  async input => {
    try {
      const {output} = await prompt(input);
      return output!;
    } catch (error) {
      console.error('Failed to generate prompt with best model, attempting fallback model:', error);
      // Implement fallback model logic here, for example:
      // const { output } = await fallbackPrompt(input);
      // return output!;
      throw new Error('Fallback model not implemented yet.');
    }
  }
);
