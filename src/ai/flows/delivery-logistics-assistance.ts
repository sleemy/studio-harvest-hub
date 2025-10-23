'use server';

/**
 * @fileOverview An AI assistant for sellers to determine the best delivery options.
 *
 * - deliveryLogisticsAssistance - A function that provides delivery suggestions based on order details, weather, and delivery service availability.
 * - DeliveryLogisticsAssistanceInput - The input type for the deliveryLogisticsAssistance function.
 * - DeliveryLogisticsAssistanceOutput - The return type for the deliveryLogisticsAssistance function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const DeliveryLogisticsAssistanceInputSchema = z.object({
  orderDetails: z
    .string()
    .describe('Details of the order, including items, quantity, and destination.'),
  weatherConditions: z
    .string()
    .describe('Current weather conditions at the origin and destination.'),
  deliveryServiceAvailability: z
    .string()
    .describe('Availability and estimated delivery times of different delivery services.'),
});
export type DeliveryLogisticsAssistanceInput = z.infer<
  typeof DeliveryLogisticsAssistanceInputSchema
>;

const DeliveryLogisticsAssistanceOutputSchema = z.object({
  suggestedDeliveryMethod: z
    .string()
    .describe('The suggested delivery method (e.g., courier, local delivery).'),
  suggestedDeliveryTiming: z
    .string()
    .describe('The suggested delivery timing (e.g., same day, next day).'),
  reasoning: z
    .string()
    .describe('The reasoning behind the delivery suggestions.'),
});
export type DeliveryLogisticsAssistanceOutput = z.infer<
  typeof DeliveryLogisticsAssistanceOutputSchema
>;

export async function deliveryLogisticsAssistance(
  input: DeliveryLogisticsAssistanceInput
): Promise<DeliveryLogisticsAssistanceOutput> {
  return deliveryLogisticsAssistanceFlow(input);
}

const prompt = ai.definePrompt({
  name: 'deliveryLogisticsAssistancePrompt',
  input: {schema: DeliveryLogisticsAssistanceInputSchema},
  output: {schema: DeliveryLogisticsAssistanceOutputSchema},
  prompt: `You are an AI assistant helping sellers determine the best delivery options for their orders.

  Analyze the order details, current weather conditions, and delivery service availability to suggest the best delivery method and timing.

  Order Details: {{{orderDetails}}}
  Weather Conditions: {{{weatherConditions}}}
  Delivery Service Availability: {{{deliveryServiceAvailability}}}

  Consider all factors to provide a well-reasoned suggestion.

  Format your response as follows:

  Suggested Delivery Method: [The suggested delivery method]
  Suggested Delivery Timing: [The suggested delivery timing]
  Reasoning: [The reasoning behind the suggestions]`,
});

const deliveryLogisticsAssistanceFlow = ai.defineFlow(
  {
    name: 'deliveryLogisticsAssistanceFlow',
    inputSchema: DeliveryLogisticsAssistanceInputSchema,
    outputSchema: DeliveryLogisticsAssistanceOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
