/**
 * @fileoverview This file initializes and aiconfigures the Genkit AI toolkit.
 * It sets up the necessary plugins, such as Google AI, and exports a
 * configured `ai` object for use throughout the application.
 *
 * This setup is crucial for defining AI flows, prompts, and tools,
 * enabling the integration of generative AI capabilities into the application.
 */

import {genkit} from 'genkit';
import {googleAI} from '@genkit-ai/googleai';
import {nextPlugin} from '@genkit-ai/next';

// Stop compilation if the API key is not set.
if (!process.env.GEMINI_API_KEY) {
  throw new Error(
    'GEMINI_API_KEY environment variable not set. Please create a .env.local file and set it.'
  );
}

export const ai = genkit({
  plugins: [
    googleAI({
      apiKey: process.env.GEMINI_API_KEY,
    }),
    nextPlugin(),
  ],
  // Log all traces to the console for debugging.
  traceStore: 'local',
  // Store flow states in-memory.
  flowStateStore: 'local',
  // By default, only log errors to the console.
  logLevel: 'error',
});
