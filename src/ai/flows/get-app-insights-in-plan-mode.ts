'use server';
/**
 * @fileOverview A Genkit flow for providing strategic insights and information about an application's architecture or tech stack in 'Plan' mode.
 *
 * - getAppInsightsInPlanMode - A function that handles queries about application insights.
 * - GetAppInsightsInPlanModeInput - The input type for the getAppInsightsInPlanMode function.
 * - GetAppInsightsInPlanModeOutput - The return type for the getAppInsightsInPlanMode function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GetAppInsightsInPlanModeInputSchema = z
  .object({
    question: z
      .string()
      .describe("The user's question about the application's architecture or tech stack."),
    appDescription: z
      .string()
      .optional()
      .describe(
        'An optional description of the application for context, if available.'
      ),
  })
  .describe('Input for asking for strategic insights about the application.');
export type GetAppInsightsInPlanModeInput = z.infer<
  typeof GetAppInsightsInPlanModeInputSchema
>;

const GetAppInsightsInPlanModeOutputSchema = z
  .object({
    answer: z
      .string()
      .describe('The AI-generated strategic insight or answer to the question.'),
  })
  .describe('Output containing the strategic insights or answer from the AI.');
export type GetAppInsightsInPlanModeOutput = z.infer<
  typeof GetAppInsightsInPlanModeOutputSchema
>;

export async function getAppInsightsInPlanMode(
  input: GetAppInsightsInPlanModeInput
): Promise<GetAppInsightsInPlanModeOutput> {
  return getAppInsightsInPlanModeFlow(input);
}

const prompt = ai.definePrompt({
  name: 'getAppInsightsInPlanModePrompt',
  input: {schema: GetAppInsightsInPlanModeInputSchema},
  output: {schema: GetAppInsightsInPlanModeOutputSchema},
  prompt: `You are an expert software architect and technical advisor.

The user is in 'Plan' mode and wants strategic insights about their application. They might ask about the application's architecture, suitable tech stacks, best practices, or general development strategy.

${'{{{appDescription}}}' &&
    `Here is a description of the application for your context: ${'{{{appDescription}}}'}`}

Question: {{{question}}}

Provide a thoughtful, strategic, and detailed answer. Focus on high-level guidance, architectural patterns, and relevant tech stack considerations rather than coding details.
`,
});

const getAppInsightsInPlanModeFlow = ai.defineFlow(
  {
    name: 'getAppInsightsInPlanModeFlow',
    inputSchema: GetAppInsightsInPlanModeInputSchema,
    outputSchema: GetAppInsightsInPlanModeOutputSchema,
  },
  async (input) => {
    const {output} = await prompt(input);
    return output!;
  }
);
