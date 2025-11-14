'use server';

/**
 * @fileOverview Provides AI-driven food recommendations for livestock based on symptoms.
 *
 * - getFoodRecommendation - Generates a food recommendation based on symptoms.
 * - FoodRecommendationInput - The input type for the getFoodRecommendation function.
 * - FoodRecommendationOutput - The return type for the getFoodRecommendation function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const FoodRecommendationInputSchema = z.object({
  symptoms: z.string().describe('A description of the animal\'s symptoms.'),
});
export type FoodRecommendationInput = z.infer<typeof FoodRecommendationInputSchema>;

const FoodRecommendationOutputSchema = z.object({
  recommendation: z
    .string()
    .describe('The suggested food and diet plan for the animal.'),
});
export type FoodRecommendationOutput = z.infer<typeof FoodRecommendationOutputSchema>;

export async function getFoodRecommendation(
  input: FoodRecommendationInput
): Promise<FoodRecommendationOutput> {
  return foodRecommendationFlow(input);
}

const foodRecommendationPrompt = ai.definePrompt({
  name: 'foodRecommendationPrompt',
  input: {schema: FoodRecommendationInputSchema},
  output: {schema: FoodRecommendationOutputSchema},
  prompt: `You are an expert veterinarian specializing in animal nutrition. Based on the provided symptoms, recommend a diet and food plan to help the animal recover.

Symptoms: {{{symptoms}}}

Provide a clear, actionable food recommendation.`,
});

const foodRecommendationFlow = ai.defineFlow(
  {
    name: 'foodRecommendationFlow',
    inputSchema: FoodRecommendationInputSchema,
    outputSchema: FoodRecommendationOutputSchema,
  },
  async input => {
    const {output} = await foodRecommendationPrompt(input);
    return output!;
  }
);
