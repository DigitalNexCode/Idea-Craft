import { config } from 'dotenv';
config();

import '@/ai/flows/refine-prompt-with-ai.ts';
import '@/ai/flows/fallback-to-free-model.ts';
import '@/ai/flows/generate-detailed-prompt.ts';