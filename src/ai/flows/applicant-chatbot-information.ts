'use server';
/**
 * @fileOverview An AI chatbot assistant to answer applicant queries about the admissions process.
 *
 * - applicantChatbotInformation - A function that handles applicant queries.
 * - ApplicantChatbotInformationInput - The input type for the applicantChatbotInformation function.
 * - ApplicantChatbotInformationOutput - The return type for the applicantChatbotInformation function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ApplicantChatbotInformationInputSchema = z
  .string()
  .describe('The question from the applicant about the admissions process.');
export type ApplicantChatbotInformationInput = z.infer<
  typeof ApplicantChatbotInformationInputSchema
>;

const ApplicantChatbotInformationOutputSchema = z
  .string()
  .describe('The concise and accurate answer to the applicant\'s question.');
export type ApplicantChatbotInformationOutput = z.infer<
  typeof ApplicantChatbotInformationOutputSchema
>;

export async function applicantChatbotInformation(
  input: ApplicantChatbotInformationInput
): Promise<ApplicantChatbotInformationOutput> {
  return applicantChatbotInformationFlow(input);
}

const prompt = ai.definePrompt({
  name: 'applicantChatbotInformationPrompt',
  input: {schema: ApplicantChatbotInformationInputSchema},
  output: {schema: ApplicantChatbotInformationOutputSchema},
  prompt: `You are an AI chatbot assistant for the Purple Gate Admissions Portal.
Your primary role is to provide accurate, concise, and helpful answers to applicant queries regarding the admissions process.

Key areas you can answer questions about include:
- Eligibility criteria for various programs.
- Required documents for application submission.
- Important deadlines for applications.
- Step-by-step application process.

Maintain a polite and professional tone.
If you are unable to find the answer, politely state that you cannot assist with that specific query.

Applicant's Question: {{{this}}}`,
});

const applicantChatbotInformationFlow = ai.defineFlow(
  {
    name: 'applicantChatbotInformationFlow',
    inputSchema: ApplicantChatbotInformationInputSchema,
    outputSchema: ApplicantChatbotInformationOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
