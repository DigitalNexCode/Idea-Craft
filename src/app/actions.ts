
"use server";

import { generatePromptWithFallback } from '@/ai/flows/fallback-to-free-model';
import { refinePromptWithAI } from '@/ai/flows/refine-prompt-with-ai';
import { z } from 'zod';
import { auth } from '@/lib/firebase-admin'; // Using admin SDK on the server
import { redirect } from 'next/navigation';
import { revalidatePath } from 'next/cache';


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

const AuthSchema = z.object({
    email: z.string().email(),
    password: z.string().min(6, 'Password must be at least 6 characters long.'),
});

export type AuthState = {
  error?: string;
  success?: boolean;
};

export async function loginAction(
  prevState: AuthState,
  formData: FormData
): Promise<AuthState> {
  if (!auth) {
    return { error: 'Firebase Admin not configured. Please check your server environment variables.' };
  }
  const validatedFields = AuthSchema.safeParse({
    email: formData.get('email'),
    password: formData.get('password'),
  });

  if (!validatedFields.success) {
    return {
      error: 'Invalid email or password.',
    };
  }
  
  // Note: Firebase client-side auth is recommended for creating session cookies.
  // This server-side logic is for demonstration. A real app would use
  // client-side SDK to sign in and then pass the ID token to the server.
  // We are simulating this for now.
  
  try {
    // This is a placeholder for actual login. In a real app, you would
    // verify the user's credentials with Firebase Auth.
    console.log('Simulating login for:', validatedFields.data.email);
    // On successful login from the client, you would typically redirect.
  } catch (e: any) {
    return { error: e.message || 'Login failed.' };
  }
  revalidatePath('/');
  redirect('/');
}

export async function signupAction(
  prevState: AuthState,
  formData: FormData
): Promise<AuthState> {
  if (!auth) {
    return { error: 'Firebase Admin not configured. Please check your server environment variables.' };
  }
  const validatedFields = AuthSchema.safeParse({
    email: formData.get('email'),
    password: formData.get('password'),
  });

  if (!validatedFields.success) {
    return {
      error: 'Invalid email or password format.',
    };
  }

  const { email, password } = validatedFields.data;

  try {
    await auth.createUser({
      email,
      password,
    });
  } catch (e: any) {
    return { error: e.message || 'An unexpected error occurred.' };
  }
  revalidatePath('/');
  redirect('/');
}

export async function logoutAction() {
    // In a real app, you would handle session revocation here.
    // For now, we just redirect.
    redirect('/');
}
