
import { ai } from './genkit';
import * as z from 'zod';
import { gemini15Flash } from '@genkit-ai/googleai';

const EmailExtractionSchema = z.object({
    vendorName: z.string().describe('Name of the vendor or sender'),
    price: z.number().nullable().describe('Quoted price if available, otherwise null'),
    currency: z.string().optional().describe('Currency code, e.g. USD'),
    sentiment: z.enum(['Positive', 'Neutral', 'Negative', 'Urgent']).describe('Tone of the email'),
    summary: z.string().describe('Brief summary of the email content'),
    actionNeeded: z.boolean().describe('Whether the user needs to reply or take action'),
});

export const ingestEmailFlow = ai.defineFlow(
    {
        name: 'ingestEmailFlow',
        inputSchema: z.string(),
        outputSchema: EmailExtractionSchema,
    },
    async (emailText) => {
        const prompt = `
      Analyze the following email from a vendor. Extract key details structured as JSON.
      
      Email Content:
      "${emailText}"
      
      Extract:
      - Vendor Name
      - Price (numeric value only)
      - Sentiment
      - Brief Summary
      - Action Needed (true/false)
    `;

        const llmResponse = await ai.generate({
            model: gemini15Flash,
            prompt: prompt,
            output: { schema: EmailExtractionSchema },
        });

        const output = llmResponse.output;
        if (!output) {
            throw new Error('Failed to generate output from email');
        }
        return output;
    }
);
