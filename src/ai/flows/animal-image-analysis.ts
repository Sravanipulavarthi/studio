'use server';

/**
 * @fileOverview Provides AI-driven diagnosis suggestions based on uploaded animal images.
 *
 * - analyzeAnimalImage - Analyzes the animal image and provides disease suggestions.
 * - AnimalImageAnalysisInput - The input type for the analyzeAnimalImage function.
 * - AnimalImageAnalysisOutput - The return type for the analyzeAnimalImage function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AnimalImageAnalysisInputSchema = z.object({
  animalPhotoDataUri: z
    .string()
    .describe(
      "A photo of the animal, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
});
export type AnimalImageAnalysisInput = z.infer<typeof AnimalImageAnalysisInputSchema>;

const AnimalImageAnalysisOutputSchema = z.object({
  suggestedDiseases: z
    .string()
    .describe('A list of suggested diseases based on the image analysis.'),
});
export type AnimalImageAnalysisOutput = z.infer<typeof AnimalImageAnalysisOutputSchema>;

export async function analyzeAnimalImage(
  input: AnimalImageAnalysisInput
): Promise<AnimalImageAnalysisOutput> {
  return analyzeAnimalImageFlow(input);
}

const analyzeAnimalImagePrompt = ai.definePrompt({
  name: 'analyzeAnimalImagePrompt',
  input: {schema: AnimalImageAnalysisInputSchema},
  output: {schema: AnimalImageAnalysisOutputSchema},
  prompt: `You are an expert veterinarian specializing in diagnosing animal diseases based on images.

You will analyze the provided image and provide a list of suggested diseases that the animal might have.

Use the following image as the primary source of information about the animal's condition:

Photo: {{media url=animalPhotoDataUri}}`,
});

const analyzeAnimalImageFlow = ai.defineFlow(
  {
    name: 'analyzeAnimalImageFlow',
    inputSchema: AnimalImageAnalysisInputSchema,
    outputSchema: AnimalImageAnalysisOutputSchema,
  },
  async input => {
    const {output} = await analyzeAnimalImagePrompt(input);
    return output!;
  }
);
