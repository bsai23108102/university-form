"use server";

import { applicantChatbotInformation } from "@/ai/flows/applicant-chatbot-information";
import { getSupabaseClient } from "@/lib/supabase";
import { z } from "zod";

const inputSchema = z.object({
  message: z.string(),
});

export async function getChatbotResponse(input: { message: string }) {
  const validatedInput = inputSchema.safeParse(input);
  if (!validatedInput.success) {
    return { error: "Invalid input" };
  }
  
  try {
    const response = await applicantChatbotInformation(validatedInput.data.message);
    return { response };
  } catch (error) {
    console.error("Error calling Genkit flow:", error);
    return { error: "I'm sorry, I'm having trouble connecting. Please try again later." };
  }
}

const submitApplicationSchema = z.object({
  firstName: z.string().min(2),
  lastName: z.string().min(2),
  fatherName: z.string().min(2),
  cnic: z.string().min(13),
  dateOfBirth: z.string().min(1),
  gender: z.string().min(1),
  email: z.string().email(),
  phone: z.string().min(10),
  address: z.string().min(5),
  city: z.string().min(2),
  qualification: z.string().min(1),
  boardInstitute: z.string().min(2),
  passingYear: z.number().min(2000).max(2030),
  obtainedMarks: z.number().min(1),
  faculty: z.string().min(1),
  program: z.string().min(1),
  signatureName: z.string().min(2),
  signatureDate: z.string().min(1),
  declarationAgreed: z.literal(true),
});

export async function submitApplication(input: z.infer<typeof submitApplicationSchema>) {
  const validatedInput = submitApplicationSchema.safeParse(input);
  if (!validatedInput.success) {
    return { success: false, error: "Invalid form data." } as const;
  }

  const applicationId = `APP${Math.floor(100000 + Math.random() * 900000)}`;

  const supabase = getSupabaseClient();
  if (!supabase) {
    return {
      success: false,
      error: "Supabase is not configured. Please set NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY.",
    } as const;
  }

  const d = validatedInput.data;
  const { error } = await supabase.from("applicants").insert({
    application_id: applicationId,
    first_name: d.firstName,
    last_name: d.lastName,
    father_name: d.fatherName,
    cnic: d.cnic,
    date_of_birth: d.dateOfBirth,
    gender: d.gender,
    email: d.email,
    phone: d.phone,
    address: d.address,
    city: d.city,
    qualification: d.qualification,
    board_institute: d.boardInstitute,
    passing_year: d.passingYear,
    obtained_marks: d.obtainedMarks,
    faculty: d.faculty,
    program: d.program,
    signature_name: d.signatureName,
    signature_date: d.signatureDate,
    declaration_agreed: d.declarationAgreed,
    status: "submitted",
  });

  if (error) {
    console.error("Supabase insert error:", error);
    return { success: false, error: error.message || "Could not save your application right now. Please try again." } as const;
  }

  return { success: true, applicationId } as const;
}
