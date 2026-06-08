'use server';
/**
 * @fileOverview A Genkit flow for generating daily financial insights based on user transactions.
 *
 * - getDailyFinancialInsight - A function that provides a short, supportive financial tip based on recent transaction patterns.
 * - DailyFinancialInsightInput - The input type for the getDailyFinancialInsight function.
 * - DailyFinancialInsightOutput - The return type for the getDailyFinancialInsight function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const DailyFinancialInsightTransactionSchema = z.object({
  type: z.enum(['income', 'expense']).describe("Type of transaction, either 'income' or 'expense'."),
  amount: z.number().positive().describe('The amount of the transaction.'),
  category: z.string().optional().describe('The category for expenses (e.g., food, electricity) or null/undefined for income.'),
  notes: z.string().optional().describe('Optional notes about the transaction.'),
  date: z.string().datetime().describe('The ISO date and time of the transaction.'),
});

const DailyFinancialInsightInputSchema = z.object({
  transactions: z.array(DailyFinancialInsightTransactionSchema).describe('A list of recent financial transactions.'),
});
export type DailyFinancialInsightInput = z.infer<typeof DailyFinancialInsightInputSchema>;

const DailyFinancialInsightOutputSchema = z.object({
  tip: z.string().describe('A short, supportive financial tip or summary based on the transaction patterns.'),
});
export type DailyFinancialInsightOutput = z.infer<typeof DailyFinancialInsightOutputSchema>;

export async function getDailyFinancialInsight(input: DailyFinancialInsightInput): Promise<DailyFinancialInsightOutput> {
  return dailyFinancialInsightFlow(input);
}

const dailyFinancialInsightPrompt = ai.definePrompt({
  name: 'dailyFinancialInsightPrompt',
  input: {schema: DailyFinancialInsightInputSchema},
  output: {schema: DailyFinancialInsightOutputSchema},
  prompt: `You are a supportive financial advisor. Based on the following recent financial transactions, provide a single, short, and encouraging sentence of advice or a summary of the financial patterns. Focus on positive reinforcement or gentle guidance.

Here are the recent transactions:
{{#if transactions}}
{{#each transactions}}
- Type: {{{type}}}, Amount: {{{amount}}}{{#if category}}, Category: {{{category}}}{{/if}}{{#if notes}}, Notes: "{{{notes}}}"{{/if}}, Date: {{{date}}}
{{/each}}
{{else}}
No transactions provided for analysis.
{{/if}}

Provide your insight in a single sentence.`,
});

const dailyFinancialInsightFlow = ai.defineFlow(
  {
    name: 'dailyFinancialInsightFlow',
    inputSchema: DailyFinancialInsightInputSchema,
    outputSchema: DailyFinancialInsightOutputSchema,
  },
  async input => {
    const {output} = await dailyFinancialInsightPrompt(input);
    return output!;
  }
);
