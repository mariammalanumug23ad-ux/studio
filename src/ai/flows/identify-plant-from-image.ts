'use server';
/**
 * @fileOverview This file defines a Genkit flow for identifying plant species from an image.
 *
 * It includes the following:
 * - identifyPlantFromImage: An asynchronous function that takes an image of a plant as input and returns the identified plant species.
 * - IdentifyPlantFromImageInput: The input type for the identifyPlantFromImage function, which includes the image data URI.
 * - IdentifyPlantFromImageOutput: The output type for the identifyPlantFromImage function, which includes the identified plant species and confidence score.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const IdentifyPlantFromImageInputSchema = z.object({
  photoDataUri: z
    .string()
    .describe(
      'A photo of a plant, as a data URI that must include a MIME type and use Base64 encoding. Expected format: data:<mimetype>;base64,<encoded_data>.'
    ),
});
export type IdentifyPlantFromImageInput = z.infer<
  typeof IdentifyPlantFromImageInputSchema
>;

const IdentifyPlantFromImageOutputSchema = z.object({
  species: z.string().describe('The identified species of the plant.'),
  confidence: z
    .number()
    .describe('The confidence score of the identification (0-1).'),
});
export type IdentifyPlantFromImageOutput = z.infer<
  typeof IdentifyPlantFromImageOutputSchema
>;

export async function identifyPlantFromImage(
  input: IdentifyPlantFromImageInput
): Promise<IdentifyPlantFromImageOutput> {
  return identifyPlantFromImageFlow(input);
}

const identifyPlantFromImagePrompt = ai.definePrompt({
  name: 'identifyPlantFromImagePrompt',
  input: {schema: IdentifyPlantFromImageInputSchema},
  output: {schema: IdentifyPlantFromImageOutputSchema},
  prompt: `You are an expert botanist. You will identify the species of a plant from an image.

  Analyze the following image and provide the species name and a confidence score (0-1).

  Image: {{media url=photoDataUri}}

  Respond in JSON format.
  `,
});

const identifyPlantFromImageFlow = ai.defineFlow(
  {
    name: 'identifyPlantFromImageFlow',
    inputSchema: IdentifyPlantFromImageInputSchema,
    outputSchema: IdentifyPlantFromImageOutputSchema,
  },
  async input => {
    const {output} = await identifyPlantFromImagePrompt(input);
    return output!;
  }
);
