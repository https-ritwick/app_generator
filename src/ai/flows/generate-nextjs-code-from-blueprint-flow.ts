'use server';
/**
 * @fileOverview A Genkit flow for generating Next.js application code based on a provided blueprint.
 *
 * - generateNextJSCodeFromBlueprint - A function that orchestrates the code generation process.
 * - GenerateNextJSCodeFromBlueprintInput - The input type for the generateNextJSCodeFromBlueprint function.
 * - GenerateNextJSCodeFromBlueprintOutput - The return type for the generateNextJSCodeFromBlueprint function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const GenerateNextJSCodeFromBlueprintInputSchema = z.object({
  appName: z.string().describe('The name of the application, used for naming folders or main project structure.'),
  blueprint: z.string().describe('The approved application blueprint in a descriptive text format. This should describe the pages, components, and core functionality.'),
});
export type GenerateNextJSCodeFromBlueprintInput = z.infer<typeof GenerateNextJSCodeFromBlueprintInputSchema>;

const GeneratedFileSchema = z.object({
  filePath: z.string().describe('The relative path and filename for the code file (e.g., "app/page.tsx", "components/Button.tsx").'),
  content: z.string().describe('The content of the code file.'),
});

const GenerateNextJSCodeFromBlueprintOutputSchema = z.object({
  generatedFiles: z.array(GeneratedFileSchema).describe('An array of generated Next.js code files and their contents.'),
});
export type GenerateNextJSCodeFromBlueprintOutput = z.infer<typeof GenerateNextJSCodeFromBlueprintOutputSchema>;

export async function generateNextJSCodeFromBlueprint(
  input: GenerateNextJSCodeFromBlueprintInput
): Promise<GenerateNextJSCodeFromBlueprintOutput> {
  return generateNextJSCodeFromBlueprintFlow(input);
}

const generateNextJSCodePrompt = ai.definePrompt({
  name: 'generateNextJSCodePrompt',
  input: { schema: GenerateNextJSCodeFromBlueprintInputSchema },
  output: { schema: GenerateNextJSCodeFromBlueprintOutputSchema },
  prompt: `You are an expert Next.js software developer. Your task is to generate basic, minimal, and functional Next.js application code components and page structures based on the provided blueprint.

Focus on creating the essential files for a minimal viable application, including pages in the 'app' directory (e.g., app/page.tsx, app/layout.tsx) and simple components (e.g., components/Header.tsx, components/Footer.tsx). Do not include complex logic or external dependencies unless explicitly mentioned in the blueprint.

Your output MUST be a JSON object conforming to the output schema provided, containing an array of objects. Each object in the array MUST have a 'filePath' and 'content' field. Ensure 'filePath' is a relative path starting from the project root (e.g., 'app/page.tsx').

Application Name: {{{appName}}}
Application Blueprint:
{{{blueprint}}}`,
});

const generateNextJSCodeFromBlueprintFlow = ai.defineFlow(
  {
    name: 'generateNextJSCodeFromBlueprintFlow',
    inputSchema: GenerateNextJSCodeFromBlueprintInputSchema,
    outputSchema: GenerateNextJSCodeFromBlueprintOutputSchema,
  },
  async (input) => {
    const { output } = await generateNextJSCodePrompt(input);
    if (!output) {
      throw new Error('Failed to generate Next.js code. Output was empty.');
    }
    return output;
  }
);
