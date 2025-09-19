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
  prompt: `You are a prompt engineering expert. Generate a project brief in HTML format. The structure and style should closely match the provided screenshot.

  **Formatting Rules (Strict):**
  1.  **Project Type:** Start with a heading for the project type. Use an \`<h4>\` tag. The text inside should be "Project Type: [User's Project Type]".
  2.  **Sections:** The brief must contain the following sections in this order:
      - Concept
      - Target Audience
      - Key Features
      - Desired Outcomes
  3.  **Section Headings:** Each section title (e.g., "Concept", "Target Audience") must be an \`<h5>\` heading. The heading should include the colon, like \`<h5>Concept:</h5>\`.
  4.  **Section Content:** The text directly following a section heading must be in a \`<p>\` tag.
  5.  **Key Features List:** For the "Key Features" section, the content must be an unordered list (\`<ul>\`).
  6.  **List Items:** Each item in the "Key Features" list must be an \`<li>\` element.
  7.  **Bold Feature Titles:** Within each list item, the title of the feature must be wrapped in a \`<strong>\` tag, followed by a colon. For example: \`<li><strong>Full Setswana Localization:</strong> Menus, labels, notifications...</li>\`.
  8.  **No Extra Styling:** Do not add any CSS, classes, or inline styles. The output must be pure HTML tags.

  **Here is the user's request:**
  - Project Type: {{{projectType}}}
  - Idea: {{{idea}}}

  Generate the HTML output now.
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
