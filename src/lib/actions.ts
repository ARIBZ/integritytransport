'use server';

import { z } from 'zod';
import {
  optimizeDeliveryRoute,
  type OptimizeDeliveryRouteOutput,
} from '@/ai/flows/optimize-delivery-route';

const routeOptimizationSchema = z.object({
  locations: z
    .array(
      z.object({
        address: z.string().min(1, { message: 'Address is required.' }),
      })
    )
    .min(2, { message: 'At least two locations are required.' }),
});

export type FormState = {
  message: string;
  data?: OptimizeDeliveryRouteOutput;
  errors?: {
    locations?: string[];
  };
};

// A mock function to geocode addresses
async function geocodeAddress(address: string) {
  // In a real app, you would use a geocoding service like Google Maps Geocoding API
  // For now, we'll return mock coordinates based on a hash of the address
  // to ensure some level of determinism for the same input.
  let hash = 0;
  for (let i = 0; i < address.length; i++) {
    const char = address.charCodeAt(i);
    hash = (hash << 5) - hash + char;
    hash = hash & hash; // Convert to 32bit integer
  }

  // Base coordinates for Lagos
  const baseLat = 6.5244;
  const baseLng = 3.3792;

  // Generate pseudo-random offset
  const latOffset = ((hash % 1000) / 10000) * (Math.random() > 0.5 ? 1 : -1);
  const lngOffset = (((hash >> 16) % 1000) / 10000) * (Math.random() > 0.5 ? 1 : -1);
  
  return {
    latitude: baseLat + latOffset,
    longitude: baseLng + lngOffset,
  };
}

export async function handleOptimizeRoute(
  prevState: FormState,
  formData: FormData
): Promise<FormState> {
  const addresses = formData.getAll('address');
  const locations = addresses.map((address) => ({ address: address as string }));

  const validatedFields = routeOptimizationSchema.safeParse({ locations });

  if (!validatedFields.success) {
    return {
      message: 'Validation failed. Please check your inputs.',
      errors: validatedFields.error.flatten().fieldErrors,
    };
  }

  try {
    const locationsWithCoords = await Promise.all(
      validatedFields.data.locations.map(async (loc) => {
        const coords = await geocodeAddress(loc.address);
        return {
          ...coords,
          address: loc.address,
        };
      })
    );
    
    const input = {
      locations: locationsWithCoords,
      currentTime: new Date().toISOString(),
    };

    const result = await optimizeDeliveryRoute(input);
    
    return {
      message: 'Route optimized successfully.',
      data: result,
    };
  } catch (error) {
    console.error('Error optimizing route:', error);
    return {
      message: 'An unexpected error occurred while optimizing the route.',
    };
  }
}
