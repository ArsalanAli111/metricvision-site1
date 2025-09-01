'use server';
/**
 * @fileOverview This file defines a Genkit flow for generating AI-driven insights from dashboard data.
 *
 * It includes:
 * - generateInsights - A function to generate insights from data.
 * - GenerateInsightsInput - The input type for the generateInsights function.
 * - GenerateInsightsOutput - The output type for the generateInsights function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateInsightsInputSchema = z.object({
  dashboardData: z
    .string()
    .describe('The data from the dashboard, in JSON format.'),
  kpiDescriptions: z
    .string()
    .describe('A description of each of the KPIs shown in the dashboard.'),
  userQuestion: z
    .string()
    .describe('The user question about the dashboard data, such as forecasting future performance.'),
});
export type GenerateInsightsInput = z.infer<typeof GenerateInsightsInputSchema>;

const GenerateInsightsOutputSchema = z.object({
  insights: z.string().describe('The AI-driven insights based on the data.'),
});
export type GenerateInsightsOutput = z.infer<typeof GenerateInsightsOutputSchema>;

export async function generateInsights(input: GenerateInsightsInput): Promise<GenerateInsightsOutput> {
  return generateInsightsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateInsightsPrompt',
  input: {schema: GenerateInsightsInputSchema},
  output: {schema: GenerateInsightsOutputSchema},
  prompt: `You are an AI assistant that provides insights based on dashboard data.

You will be provided with the data from the dashboard, descriptions of the KPIs, and a user question.

Your task is to analyze the data and provide insights that answer the user's question. If the user asks for a prediction, use the data to forecast future performance.

Dashboard Data: {{{dashboardData}}}
KPI Descriptions: {{{kpiDescriptions}}}
User Question: {{{userQuestion}}}

Insights:`,
});

const generateInsightsFlow = ai.defineFlow(
  {
    name: 'generateInsightsFlow',
    inputSchema: GenerateInsightsInputSchema,
    outputSchema: GenerateInsightsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
