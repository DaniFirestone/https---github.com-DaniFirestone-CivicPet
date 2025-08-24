'use server';
/**
 * @fileOverview This file defines a Genkit flow for censoring celebratory messages to ensure they are appropriate for public display.
 *
 * - censorCelebratoryMessage - A function that censors the input message.
 * - CensorCelebratoryMessageInput - The input type for the censorCelebratoryMessage function.
 * - CensorCelebratoryMessageOutput - The return type for the censorCelebratoryMessage function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const CensorCelebratoryMessageInputSchema = z.object({
  message: z.string().describe('The celebratory message to be censored.'),
});
export type CensorCelebratoryMessageInput = z.infer<typeof CensorCelebratoryMessageInputSchema>;

const CensorCelebratoryMessageOutputSchema = z.object({
  censoredMessage: z
    .string()
    .describe('The censored celebratory message, with any inappropriate content removed or replaced.'),
  isSafe: z.boolean().describe('Whether the message is deemed safe for public display.'),
});
export type CensorCelebratoryMessageOutput = z.infer<typeof CensorCelebratoryMessageOutputSchema>;

export async function censorCelebratoryMessage(
  input: CensorCelebratoryMessageInput
): Promise<CensorCelebratoryMessageOutput> {
  return censorCelebratoryMessageFlow(input);
}

const censorCelebratoryMessagePrompt = ai.definePrompt({
  name: 'censorCelebratoryMessagePrompt',
  input: {schema: CensorCelebratoryMessageInputSchema},
  output: {schema: CensorCelebratoryMessageOutputSchema},
  prompt: `You are a content moderation AI that ensures celebratory messages are appropriate for public display on a city-maintained AR robot.

  A user has submitted the following message:
  {{message}}

  Determine if the message contains any offensive, inappropriate, or otherwise undesirable content (e.g., hate speech, profanity, personal information).

  If the message is safe, return the original message in the censoredMessage field and set isSafe to true.
  If the message is unsafe, replace the inappropriate content with asterisks (*) and set isSafe to false. Do not reveal what was censored.
  Respond ONLY in JSON.`,
  config: {
    safetySettings: [
      {category: 'HARM_CATEGORY_HATE_SPEECH', threshold: 'BLOCK_ONLY_HIGH'},
      {category: 'HARM_CATEGORY_DANGEROUS_CONTENT', threshold: 'BLOCK_NONE'},
      {category: 'HARM_CATEGORY_HARASSMENT', threshold: 'BLOCK_MEDIUM_AND_ABOVE'},
      {category: 'HARM_CATEGORY_SEXUALLY_EXPLICIT', threshold: 'BLOCK_LOW_AND_ABOVE'},
    ],
  },
});

const censorCelebratoryMessageFlow = ai.defineFlow(
  {
    name: 'censorCelebratoryMessageFlow',
    inputSchema: CensorCelebratoryMessageInputSchema,
    outputSchema: CensorCelebratoryMessageOutputSchema,
  },
  async input => {
    const {output} = await censorCelebratoryMessagePrompt(input);
    return output!;
  }
);
