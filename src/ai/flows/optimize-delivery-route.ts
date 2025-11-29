'use server';

/**
 * @fileOverview This file defines a Genkit flow for optimizing delivery routes in Lagos, considering traffic conditions.
 *
 * - `optimizeDeliveryRoute`: A function that accepts a list of locations and returns an optimized route.
 * - `OptimizeDeliveryRouteInput`: The input type for the `optimizeDeliveryRoute` function.
 * - `OptimizeDeliveryRouteOutput`: The output type for the `optimizeDeliveryRoute` function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const OptimizeDeliveryRouteInputSchema = z.object({
  locations: z.array(
    z.object({
      latitude: z.number().describe('The latitude of the location.'),
      longitude: z.number().describe('The longitude of the location.'),
      address: z.string().optional().describe('The address of the location.'),
    })
  ).describe('An array of delivery locations with latitude and longitude.'),
  currentTime: z.string().describe('The current time of day in ISO format.'),
});

export type OptimizeDeliveryRouteInput = z.infer<typeof OptimizeDeliveryRouteInputSchema>;

const OptimizeDeliveryRouteOutputSchema = z.object({
  optimizedRoute: z.array(
    z.object({
      latitude: z.number().describe('The latitude of the location.'),
      longitude: z.number().describe('The longitude of the location.'),
      address: z.string().optional().describe('The address of the location.'),
    })
  ).describe('An array of delivery locations in the optimized order.'),
  estimatedTime: z.string().describe('The estimated time to complete the route.'),
});

export type OptimizeDeliveryRouteOutput = z.infer<typeof OptimizeDeliveryRouteOutputSchema>;

export async function optimizeDeliveryRoute(input: OptimizeDeliveryRouteInput): Promise<OptimizeDeliveryRouteOutput> {
  return optimizeDeliveryRouteFlow(input);
}

const optimizeDeliveryRoutePrompt = ai.definePrompt({
  name: 'optimizeDeliveryRoutePrompt',
  input: {schema: OptimizeDeliveryRouteInputSchema},
  output: {schema: OptimizeDeliveryRouteOutputSchema},
  prompt: `You are a route optimization expert specializing in Lagos, Nigeria.

Given the following delivery locations and the current time, determine the most efficient delivery route considering traffic conditions and typical Lagos traffic patterns.

Locations:
{{#each locations}}
  - Latitude: {{this.latitude}}, Longitude: {{this.longitude}}, Address: {{this.address}}
{{/each}}

Current Time: {{currentTime}}

Optimize the route to minimize delivery time.

Return the optimized route and the estimated time to complete the route.

Make sure to return the result in the following JSON format:
${JSON.stringify(OptimizeDeliveryRouteOutputSchema.shape, null, 2)}`,
});

const optimizeDeliveryRouteFlow = ai.defineFlow(
  {
    name: 'optimizeDeliveryRouteFlow',
    inputSchema: OptimizeDeliveryRouteInputSchema,
    outputSchema: OptimizeDeliveryRouteOutputSchema,
  },
  async input => {
    const {output} = await optimizeDeliveryRoutePrompt(input);
    return output!;
  }
);
