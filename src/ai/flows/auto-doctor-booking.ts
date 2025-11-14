'use server';

/**
 * @fileOverview Implements the Auto Doctor Booking flow, which connects farmers with veterinarians based on AI-assessed severity of livestock symptoms.
 *
 * - autoDoctorBooking - A function that initiates the auto doctor booking process.
 * - AutoDoctorBookingInput - The input type for the autoDoctorBooking function, including symptom description and optional image.
 * - AutoDoctorBookingOutput - The return type for the autoDoctorBooking function, providing diagnosis and veterinarian contact information.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AutoDoctorBookingInputSchema = z.object({
  symptomDescription: z
    .string()
    .describe('Description of the livestock symptoms provided by the farmer.'),
  animalImageDataUri: z
    .string()
    .optional()
    .describe(
      "A photo of the animal showing symptoms, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
});
export type AutoDoctorBookingInput = z.infer<typeof AutoDoctorBookingInputSchema>;

const AutoDoctorBookingOutputSchema = z.object({
  diagnosis: z.string().describe('AI-driven diagnosis of the livestock condition.'),
  severityAssessment: z
    .string()
    .describe('Assessment of the severity of the condition (e.g., low, medium, high).'),
  suggestedTreatment: z.string().describe('Suggested treatment plan based on the diagnosis.'),
  veterinarianContactInfo: z
    .string()
    .describe('Contact information of the assigned veterinarian, including name, phone number, and location.'),
});
export type AutoDoctorBookingOutput = z.infer<typeof AutoDoctorBookingOutputSchema>;

export async function autoDoctorBooking(input: AutoDoctorBookingInput): Promise<AutoDoctorBookingOutput> {
  return autoDoctorBookingFlow(input);
}

const assessSymptomsPrompt = ai.definePrompt({
  name: 'assessSymptomsPrompt',
  input: {schema: AutoDoctorBookingInputSchema},
  output: {schema: AutoDoctorBookingOutputSchema},
  prompt: `You are an AI assistant designed to help farmers connect with veterinarians. Based on the farmer's description of their livestock's symptoms and the image (if provided), provide a diagnosis, assess the severity of the condition, suggest a treatment plan, and provide contact information for a suitable veterinarian.

Here is the information provided by the farmer:
Symptom Description: {{{symptomDescription}}}

{{#if animalImageDataUri}}
Animal Image: {{media url=animalImageDataUri}}
{{/if}}

Respond in a structured format with diagnosis, severityAssessment, suggestedTreatment, and veterinarianContactInfo.
`,
});

const autoDoctorBookingFlow = ai.defineFlow(
  {
    name: 'autoDoctorBookingFlow',
    inputSchema: AutoDoctorBookingInputSchema,
    outputSchema: AutoDoctorBookingOutputSchema,
  },
  async input => {
    const {output} = await assessSymptomsPrompt(input);
    return output!;
  }
);
