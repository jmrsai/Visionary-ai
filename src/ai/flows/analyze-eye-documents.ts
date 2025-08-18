'use server';

/**
 * @fileOverview This file defines a Genkit flow for analyzing eye-related medical documents.
 *
 * It allows users to upload documents, extracts relevant information, and aids in diagnosis.
 * - analyzeEyeDocuments - A function that handles the document analysis process.
 * - AnalyzeEyeDocumentsInput - The input type for the analyzeEyeDocuments function.
 * - AnalyzeEyeDocumentsOutput - The return type for the analyzeEyeDocuments function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AnalyzeEyeDocumentsInputSchema = z.object({
  documentDataUri: z
    .string()
    .describe(
      "A medical document or image of a document, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
});
export type AnalyzeEyeDocumentsInput = z.infer<typeof AnalyzeEyeDocumentsInputSchema>;

const AnalyzeEyeDocumentsOutputSchema = z.object({
  extractedInformation: z
    .string()
    .describe('The relevant information extracted from the document.'),
});
export type AnalyzeEyeDocumentsOutput = z.infer<typeof AnalyzeEyeDocumentsOutputSchema>;

export async function analyzeEyeDocuments(
  input: AnalyzeEyeDocumentsInput
): Promise<AnalyzeEyeDocumentsOutput> {
  return analyzeEyeDocumentsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'analyzeEyeDocumentsPrompt',
  input: {schema: AnalyzeEyeDocumentsInputSchema},
  output: {schema: AnalyzeEyeDocumentsOutputSchema},
  prompt: `You are an expert medical document analyst specializing in ophthalmology.

You will analyze the provided medical document and extract any information relevant to a patient's eye health or potential diagnosis.

Document: {{media url=documentDataUri}}`,
});

const analyzeEyeDocumentsFlow = ai.defineFlow(
  {
    name: 'analyzeEyeDocumentsFlow',
    inputSchema: AnalyzeEyeDocumentsInputSchema,
    outputSchema: AnalyzeEyeDocumentsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
