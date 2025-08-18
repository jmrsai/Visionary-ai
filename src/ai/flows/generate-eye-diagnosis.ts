'use server';

/**
 * @fileOverview An AI agent to generate a preliminary eye diagnosis based on symptoms and uploaded documents.
 *
 * - generateEyeDiagnosis - A function that handles the eye diagnosis process.
 * - GenerateEyeDiagnosisInput - The input type for the generateEyeDiagnosis function.
 * - GenerateEyeDiagnosisOutput - The return type for the generateEyeDiagnosis function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateEyeDiagnosisInputSchema = z.object({
  symptoms: z
    .string()
    .describe('A list of symptoms provided by the user.'),
  documentDataUri: z
    .string()
    .optional()
    .describe(
      "A medical document or image uploaded by the user, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
});
export type GenerateEyeDiagnosisInput = z.infer<typeof GenerateEyeDiagnosisInputSchema>;

const GenerateEyeDiagnosisOutputSchema = z.object({
  diagnosis: z.string().describe('The preliminary diagnosis of potential eye conditions.'),
});
export type GenerateEyeDiagnosisOutput = z.infer<typeof GenerateEyeDiagnosisOutputSchema>;

export async function generateEyeDiagnosis(input: GenerateEyeDiagnosisInput): Promise<GenerateEyeDiagnosisOutput> {
  return generateEyeDiagnosisFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateEyeDiagnosisPrompt',
  input: {schema: GenerateEyeDiagnosisInputSchema},
  output: {schema: GenerateEyeDiagnosisOutputSchema},
  prompt: `You are an ophthalmologist specializing in diagnosing eye conditions.  Based on the provided symptoms and any uploaded medical documents, generate a preliminary diagnosis.  This diagnosis is for informational purposes only and should not be considered a substitute for professional medical advice.

Symptoms: {{{symptoms}}}

{{#if documentDataUri}}
Medical Document/Image: {{media url=documentDataUri}}
{{/if}}`,
});

const generateEyeDiagnosisFlow = ai.defineFlow(
  {
    name: 'generateEyeDiagnosisFlow',
    inputSchema: GenerateEyeDiagnosisInputSchema,
    outputSchema: GenerateEyeDiagnosisOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
