// src/ai/flows/smart-tips.ts
'use server';

/**
 * @fileOverview SmartTips tool powered by generative AI, analyzing user behavior
 * within the app and proactively offering context-aware guidance and tips
 * to improve farm management efficiency.
 *
 * - getSmartTip - A function that generates a smart tip based on user context.
 * - SmartTipInput - The input type for the getSmartTip function.
 * - SmartTipOutput - The return type for the getSmartTip function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SmartTipInputSchema = z.object({
  userActions: z.string().describe('A summary of recent user actions within the Sunridge Pro app.'),
  currentContext: z.string().describe('The user\u2019s current location or task within the app.'),
});
export type SmartTipInput = z.infer<typeof SmartTipInputSchema>;

const SmartTipOutputSchema = z.object({
  tip: z.string().describe('A context-aware tip to improve farm management efficiency.'),
  reasoning: z.string().describe('The reasoning behind the provided tip, explaining how it addresses the user\u2019s needs.'),
});
export type SmartTipOutput = z.infer<typeof SmartTipOutputSchema>;

export async function getSmartTip(input: SmartTipInput): Promise<SmartTipOutput> {
  return smartTipFlow(input);
}

const prompt = ai.definePrompt({
  name: 'smartTipPrompt',
  input: {schema: SmartTipInputSchema},
  output: {schema: SmartTipOutputSchema},
  prompt: `You are an AI assistant integrated into Sunridge Pro, a farm management application.
Your purpose is to provide SmartTips to users based on their recent activity and current context within the app.
These tips should help users leverage overlooked features and streamline their operational workflows.

Here's the user's recent activity:
{{userActions}}

And here's their current context within the app:
{{currentContext}}

Based on this information, provide a single, actionable tip to improve the user's farm management efficiency.
Also, explain your reasoning for the tip, highlighting how it addresses the user's needs.

Output the tip and reasoning in a JSON format that matches the schema description provided.
`,
});

const smartTipFlow = ai.defineFlow(
  {
    name: 'smartTipFlow',
    inputSchema: SmartTipInputSchema,
    outputSchema: SmartTipOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
