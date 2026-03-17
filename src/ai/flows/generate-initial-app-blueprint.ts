'use server';
/**
 * @fileOverview This file implements a Genkit flow that generates an initial application blueprint
 * based on user requirements, including suggested pages, components, and core functionalities.
 *
 * - generateInitialAppBlueprint - A function that handles the blueprint generation process.
 * - AppBlueprintInput - The input type for the generateInitialAppBlueprint function.
 * - AppBlueprintOutput - The return type for the generateInitialAppBlueprint function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AppBlueprintInputSchema = z
  .object({
    requirements: z.string().describe('Detailed requirements for the application.'),
  })
  .describe('Input for generating an application blueprint.');

export type AppBlueprintInput = z.infer<typeof AppBlueprintInputSchema>;

const AppBlueprintOutputSchema = z
  .object({
    pages: z
      .array(
        z.object({
          name: z.string().describe('The name of the page (e.g., "Homepage").'),
          route: z.string().describe('The URL route for the page (e.g., "/").'),
          description: z.string().describe('A brief description of the page purpose and content.'),
        })
      )
      .describe('A list of suggested pages for the application.'),
    components: z
      .array(
        z.object({
          name: z.string().describe('The name of the component (e.g., "Navbar").'),
          description: z.string().describe('A brief description of the component functionality and appearance.'),
          props: z
            .array(z.string())
            .optional()
            .describe('An optional list of key props the component might accept.'),
        })
      )
      .describe('A list of suggested reusable UI components.'),
    coreFunctionalities: z
      .array(z.string())
      .describe('A list of the main features and functionalities of the application.'),
  })
  .describe('Output containing the generated application blueprint.');

export type AppBlueprintOutput = z.infer<typeof AppBlueprintOutputSchema>;

export async function generateInitialAppBlueprint(
  input: AppBlueprintInput
): Promise<AppBlueprintOutput> {
  return generateInitialAppBlueprintFlow(input);
}

const blueprintPrompt = ai.definePrompt({
  name: 'generateAppBlueprintPrompt',
  input: {schema: AppBlueprintInputSchema},
  output: {schema: AppBlueprintOutputSchema},
  prompt: `You are an expert software architect specializing in Next.js applications.
Your task is to analyze the user's application requirements and generate a detailed application blueprint.
The blueprint should be provided in a structured JSON format.

Specifically, include:
1. A 'pages' array: Each object in this array should have 'name', 'route', and 'description' fields for suggested application pages.
2. A 'components' array: Each object in this array should have 'name', 'description', and an optional 'props' array (listing key prop names) for reusable UI components.
3. A 'coreFunctionalities' array: This should be a list of the main features and functionalities of the application.

User Requirements:
{{{requirements}}}`,
});

const generateInitialAppBlueprintFlow = ai.defineFlow(
  {
    name: 'generateInitialAppBlueprintFlow',
    inputSchema: AppBlueprintInputSchema,
    outputSchema: AppBlueprintOutputSchema,
  },
  async input => {
    const {output} = await blueprintPrompt(input);
    return output!;
  }
);
