"use server";

import { applicantChatbotInformation } from "@/ai/flows/applicant-chatbot-information";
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
