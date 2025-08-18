"use server";

import { generateEyeDiagnosis } from "@/ai/flows/generate-eye-diagnosis";
import { z } from "zod";

const diagnosisSchema = z.object({
  symptoms: z.string().min(10, { message: "Please describe your symptoms in at least 10 characters." }),
  document: z.string().optional(),
});

export type DiagnosisState = {
  message?: string | null;
  diagnosis?: string | null;
  errors?: {
    symptoms?: string[];
    document?: string[];
  };
  _reset?: number; // Hack to allow resetting form
};

export async function getDiagnosis(
  prevState: DiagnosisState,
  formData: FormData
): Promise<DiagnosisState> {
  const validatedFields = diagnosisSchema.safeParse({
    symptoms: formData.get("symptoms"),
    document: formData.get("document"),
  });

  if (!validatedFields.success) {
    return {
      errors: validatedFields.error.flatten().fieldErrors,
      message: "Invalid input. Please check the fields.",
    };
  }

  try {
    const result = await generateEyeDiagnosis({
      symptoms: validatedFields.data.symptoms,
      documentDataUri: validatedFields.data.document,
    });

    if (!result.diagnosis) {
        return { message: "The AI could not generate a diagnosis based on the provided information. Please try adding more details." };
    }

    return { diagnosis: result.diagnosis, message: "Diagnosis generated successfully." };
  } catch (error) {
    console.error(error);
    return { message: "An unexpected error occurred while communicating with the AI. Please try again later." };
  }
}
