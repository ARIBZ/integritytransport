'use client';

import { useFormState, useFormStatus } from 'react-dom';
import { useFieldArray, useForm } from 'react-hook-form';
import { handleOptimizeRoute } from '@/lib/actions';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Loader2, Plus, Trash2, MapPin, Clock, Route } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';

type FormValues = {
  locations: { address: string }[];
};

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending} className="w-full sm:w-auto">
      {pending && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
      Optimize Route
    </Button>
  );
}

export function OptimizeRouteForm() {
  const [state, formAction] = useFormState(handleOptimizeRoute, {
    message: '',
  });

  const { control, register } = useForm<FormValues>({
    defaultValues: {
      locations: [{ address: '' }, { address: '' }],
    },
  });

  const { fields, append, remove } = useFieldArray({
    control,
    name: 'locations',
  });

  return (
    <div className="grid gap-8 lg:grid-cols-2">
      <form action={formAction} className="space-y-4">
        {fields.map((field, index) => (
          <div key={field.id} className="flex items-center gap-2">
            <MapPin className="h-5 w-5 text-muted-foreground" />
            <Input
              {...register(`locations.${index}.address`)}
              name="address"
              placeholder={`Stop ${index + 1}: e.g., Ikeja City Mall`}
              className="flex-grow"
            />
            <Button
              type="button"
              variant="ghost"
              size="icon"
              onClick={() => remove(index)}
              disabled={fields.length <= 2}
              aria-label="Remove stop"
            >
              <Trash2 className="h-4 w-4 text-destructive" />
            </Button>
          </div>
        ))}
         {state.errors?.locations && (
          <p className="text-sm text-destructive">{state.errors.locations}</p>
        )}

        <div className="flex flex-wrap gap-2">
            <Button
            type="button"
            variant="outline"
            onClick={() => append({ address: '' })}
            >
            <Plus className="mr-2 h-4 w-4" />
            Add Stop
            </Button>
            <SubmitButton />
        </div>
      </form>

      <div>
        {state.message && (
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Route className="h-5 w-5 text-primary"/>
                Optimized Route
              </CardTitle>
            </CardHeader>
            <CardContent>
              {state.data ? (
                <div>
                   <div className="flex items-center gap-2 mb-4 text-sm text-muted-foreground">
                    <Clock className="h-4 w-4" />
                    <span>Estimated time: {state.data.estimatedTime}</span>
                   </div>
                  <ol className="relative border-l border-primary/50 space-y-4">
                    {state.data.optimizedRoute.map((location, index) => (
                      <li key={index} className="ml-6">
                        <span className="absolute -left-3 flex h-6 w-6 items-center justify-center rounded-full bg-primary text-primary-foreground ring-8 ring-background">
                            {index + 1}
                        </span>
                        <h3 className="font-semibold">{location.address || 'Unknown Address'}</h3>
                        <p className="text-sm text-muted-foreground">
                          Lat: {location.latitude.toFixed(4)}, Lon: {location.longitude.toFixed(4)}
                        </p>
                      </li>
                    ))}
                  </ol>
                </div>
              ) : (
                <p className={state.errors ? "text-destructive" : "text-muted-foreground"}>{state.message}</p>
              )}
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}
