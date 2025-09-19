'use server';

/**
 * @fileOverview This file defines a Genkit flow that attempts to generate a prompt using a primary model and falls back to a free model if the primary model fails.
 *
 * - generatePromptWithFallback - A function that attempts to generate a prompt using a primary model and falls back to a free model if the primary model fails.
 * - GeneratePromptWithFallbackInput - The input type for the generatePromptWithFallback function.
 * - GeneratePromptWithFallbackOutput - The return type for the generatePromptWithFallback function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GeneratePromptWithFallbackInputSchema = z.object({
  idea: z.string().describe('The user-provided idea for a mobile app or website.'),
  projectType: z.enum(['Mobile App', 'Website']).describe('The type of project (Mobile App or Website).'),
});
export type GeneratePromptWithFallbackInput = z.infer<typeof GeneratePromptWithFallbackInputSchema>;

const GeneratePromptWithFallbackOutputSchema = z.object({
  prompt: z.string().describe('The generated prompt for the mobile app or website idea.'),
});
export type GeneratePromptWithFallbackOutput = z.infer<typeof GeneratePromptWithFallbackOutputSchema>;

export async function generatePromptWithFallback(
  input: GeneratePromptWithFallbackInput
): Promise<GeneratePromptWithFallbackOutput> {
  return generatePromptWithFallbackFlow(input);
}

const primaryPrompt = ai.definePrompt({
  name: 'primaryPrompt',
  input: {schema: GeneratePromptWithFallbackInputSchema},
  output: {schema: GeneratePromptWithFallbackOutputSchema},
  prompt: `You are an AI prompt generator that specializes in creating detailed prompts for mobile app and website ideas.

  Based on the user's idea and project type, generate a comprehensive prompt that includes specific details about the project, such as target audience, key features, and desired outcomes.

  User Idea: {{{idea}}}
  Project Type: {{{projectType}}}
  \nTarget Audience: Describe who this app is for. \nKey Features: Describe what the app must do. \nDesired Outcomes: What the user hopes to achieve by using this app.
`,
});

const fallbackPrompt = ai.definePrompt({
  name: 'fallbackPrompt',
  input: {schema: GeneratePromptWithFallbackInputSchema},
  output: {schema: GeneratePromptWithFallbackOutputSchema},
  prompt: `You are a fallback AI prompt generator that creates prompts for mobile app and website ideas when the primary model fails.

  Based on the user's idea and project type, generate a prompt that includes specific details about the project, such as target audience, key features, and desired outcomes.

  User Idea: {{{idea}}}
  Project Type: {{{projectType}}}
  \nTarget Audience: Describe who this app is for. \nKey Features: Describe what the app must do. \nDesired Outcomes: What the user hopes to achieve by using this app.`,
});

const generatePromptWithFallbackFlow = ai.defineFlow(
  {
    name: 'generatePromptWithFallbackFlow',
    inputSchema: GeneratePromptWithFallbackInputSchema,
    outputSchema: GeneratePromptWithFallbackOutputSchema,
  },
  async input => {
    try {
      const {output} = await primaryPrompt(input);
      return output!;
    } catch (error) {
      console.error('Primary model failed, falling back to free model:', error);
      const {output} = await fallbackPrompt(input);
      return output!;
    }
  }
);
