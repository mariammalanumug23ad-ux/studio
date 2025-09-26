'use server';
/**
 * @fileOverview Provides customized plant care tips using generative AI, based on user input about plant type, location, and an optional image.
 *
 * - getCustomCareAdvice - A function that handles the plant care advice process.
 * - GetCustomCareAdviceInput - The input type for the getCustomCareAdvice function.
 * - GetCustomCareAdviceOutput - The return type for the getCustomCareAdvice function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GetCustomCareAdviceInputSchema = z.object({
  plantType: z.string().describe('The type of plant.'),
  location: z.string().describe('The location of the plant (e.g., indoor, outdoor, balcony).'),
  photoDataUri: z
    .string()
    .optional()
    .describe(
      "A photo of the plant, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
  additionalDetails: z.string().optional().describe('Any additional details about the plant or its condition.'),
});
export type GetCustomCareAdviceInput = z.infer<typeof GetCustomCareAdviceInputSchema>;

const GetCustomCareAdviceOutputSchema = z.object({
  careAdvice: z.string().describe('Customized care advice for the plant.'),
});
export type GetCustomCareAdviceOutput = z.infer<typeof GetCustomCareAdviceOutputSchema>;

export async function getCustomCareAdvice(input: GetCustomCareAdviceInput): Promise<GetCustomCareAdviceOutput> {
  return getCustomCareAdviceFlow(input);
}

const prompt = ai.definePrompt({
  name: 'getCustomCareAdvicePrompt',
  input: {schema: GetCustomCareAdviceInputSchema},
  output: {schema: GetCustomCareAdviceOutputSchema},
  prompt: `You are an expert plant care advisor. Provide customized care advice for the plant based on the following information:

Plant Type: {{{plantType}}}
Location: {{{location}}}

{{#if photoDataUri}}
Photo: {{media url=photoDataUri}}
{{/if}}

{{#if additionalDetails}}
Additional Details: {{{additionalDetails}}}
{{/if}}

Provide detailed and actionable advice to ensure the plant thrives.`,
});

const getCustomCareAdviceFlow = ai.defineFlow(
  {
    name: 'getCustomCareAdviceFlow',
    inputSchema: GetCustomCareAdviceInputSchema,
    outputSchema: GetCustomCareAdviceOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
