
"use server";

import { generatePromptWithFallback } from '@/ai/flows/fallback-to-free-model';
import { refinePromptWithAI } from '@/ai/flows/refine-prompt-with-ai';
import { z } from 'zod';

const GeneratePromptSchema = z.object({
  projectType: z.enum(['Mobile App', 'Website']),
  idea: z.string().min(10, "Please provide more details for your idea."),
});

export type GeneratePromptState = {
  prompt?: string;
  error?: string;
};

export async function generatePromptAction(
  prevState: GeneratePromptState,
  formData: FormData
): Promise<GeneratePromptState> {
  const validatedFields = GeneratePromptSchema.safeParse({
    projectType: formData.get('projectType'),
    idea: formData.get('idea'),
  });

  if (!validatedFields.success) {
    return {
      error: validatedFields.error.flatten().fieldErrors.idea?.[0] || 'Invalid input.',
    };
  }

  try {
    const result = await generatePromptWithFallback(validatedFields.data);
    if (result.prompt) {
      return { prompt: result.prompt };
    }
    return { error: 'Failed to generate prompt. Please try again.' };
  } catch (e) {
    console.error(e);
    return { error: 'An unexpected error occurred. Please try again later.' };
  }
}


const RefinePromptSchema = z.object({
  originalPrompt: z.string(),
  additionalInstructions: z.string().min(5, "Instructions must be at least 5 characters long."),
});

export type RefinePromptState = {
  refinedPrompt?: string;
  error?: string;
};

export async function refinePromptAction(
  prevState: RefinePromptState,
  formData: FormData
): Promise<RefinePromptState> {
    const validatedFields = RefinePromptSchema.safeParse({
        originalPrompt: formData.get('originalPrompt'),
        additionalInstructions: formData.get('additionalInstructions'),
    });

    if (!validatedFields.success) {
        return {
            error: validatedFields.error.flatten().fieldErrors.additionalInstructions?.[0] || 'Invalid input.',
        };
    }

    try {
        const result = await refinePromptWithAI(validatedFields.data);
        if (result.refinedPrompt) {
            return { refinedPrompt: result.refinedPrompt };
        }
        return { error: 'Failed to refine prompt. Please try again.' };
    } catch (e) {
        console.error(e);
        return { error: 'An unexpected error occurred. Please try again later.' };
    }
}
