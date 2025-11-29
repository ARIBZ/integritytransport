'use client';

import { useState } from 'react';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Calendar } from '@/components/ui/calendar';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover';
import { transportationOptions } from '@/lib/data';
import { cn } from '@/lib/utils';
import { format } from 'date-fns';
import { CalendarIcon, Loader2 } from 'lucide-react';
import type { TransportationMode } from '@/lib/types';
import { useToast } from '@/hooks/use-toast';

const orderSchema = z.object({
  pickupLocation: z.string().min(1, 'Pickup location is required.'),
  deliveryLocation: z.string().min(1, 'Delivery location is required.'),
  packageDetails: z.string().min(1, 'Package details are required.'),
  transportationMode: z.enum(
    ['bicycle', 'motorbike', 'car', 'truck', 'drone'],
    { required_error: 'Please select a mode of transport.' }
  ),
  bookingDate: z.date().optional(),
});

type OrderFormValues = z.infer<typeof orderSchema>;

export default function CustomerDashboardPage() {
  const { toast } = useToast();
  const [isLoading, setIsLoading] = useState(false);
  const [estimatedPrice, setEstimatedPrice] = useState<number | null>(null);

  const form = useForm<OrderFormValues>({
    resolver: zodResolver(orderSchema),
  });

  const calculatePrice = (data: Partial<OrderFormValues>) => {
    if (data.pickupLocation && data.deliveryLocation && data.transportationMode) {
      let basePrice = 200;
      switch (data.transportationMode) {
        case 'bicycle': basePrice = 500; break;
        case 'motorbike': basePrice = 1200; break;
        case 'car': basePrice = 3000; break;
        case 'truck': basePrice = 15000; break;
        case 'drone': basePrice = 4500; break;
      }
      // Mock distance calculation
      const randomFactor = Math.random() + 0.5;
      setEstimatedPrice(Math.round((basePrice * randomFactor) / 50) * 50);
    } else {
        setEstimatedPrice(null);
    }
  };

  const handleFormChange = () => {
    const values = form.getValues();
    calculatePrice(values);
  };
  
  form.watch(handleFormChange);

  function onSubmit(data: OrderFormValues) {
    setIsLoading(true);
    console.log(data);
    setTimeout(() => {
      setIsLoading(false);
      form.reset();
      setEstimatedPrice(null);
      toast({
        title: 'Order Placed!',
        description: 'Your delivery request has been successfully submitted.',
      });
    }, 1500);
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Place a New Order</CardTitle>
        <CardDescription>
          Fill in the details below to request a delivery.
        </CardDescription>
      </CardHeader>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)}>
          <CardContent className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <FormField
                control={form.control}
                name="pickupLocation"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Pickup Location</FormLabel>
                    <FormControl>
                      <Input placeholder="e.g., 123 Allen Avenue, Ikeja" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="deliveryLocation"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Delivery Location</FormLabel>
                    <FormControl>
                      <Input placeholder="e.g., 456 Admiralty Way, Lekki" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
            <FormField
              control={form.control}
              name="packageDetails"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Package Details</FormLabel>
                  <FormControl>
                    <Textarea
                      placeholder="Describe the item(s), including size and weight (e.g., '1 small box, approx 2kg')"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <div className="grid md:grid-cols-2 gap-6">
              <FormField
                control={form.control}
                name="transportationMode"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Mode of Transport</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder="Select a vehicle" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        {transportationOptions.map((option) => (
                          <SelectItem key={option.value} value={option.value}>
                            <div className="flex items-center gap-3">
                              <option.icon className="h-5 w-5 text-muted-foreground" />
                              <span>{option.label}</span>
                            </div>
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="bookingDate"
                render={({ field }) => (
                  <FormItem className="flex flex-col">
                    <FormLabel>Reservation Date (Optional)</FormLabel>
                    <Popover>
                      <PopoverTrigger asChild>
                        <FormControl>
                          <Button
                            variant={'outline'}
                            className={cn(
                              'w-full pl-3 text-left font-normal',
                              !field.value && 'text-muted-foreground'
                            )}
                          >
                            {field.value ? (
                              format(field.value, 'PPP')
                            ) : (
                              <span>Pick a date for advance booking</span>
                            )}
                            <CalendarIcon className="ml-auto h-4 w-4 opacity-50" />
                          </Button>
                        </FormControl>
                      </PopoverTrigger>
                      <PopoverContent className="w-auto p-0" align="start">
                        <Calendar
                          mode="single"
                          selected={field.value}
                          onSelect={field.onChange}
                          disabled={(date) => date < new Date() || date < new Date('1900-01-01')}
                          initialFocus
                        />
                      </PopoverContent>
                    </Popover>
                    <FormDescription>
                      Book a delivery for a future date.
                    </FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
          </CardContent>
          <CardFooter className="flex flex-col sm:flex-row items-center justify-between gap-4">
             <div className='text-lg font-bold text-primary h-10 flex items-center'>
                {estimatedPrice !== null ? `Estimated Price: ₦${estimatedPrice.toLocaleString()}` : ''}
            </div>
            <Button type="submit" disabled={isLoading}>
              {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              Place Order
            </Button>
          </CardFooter>
        </form>
      </Form>
    </Card>
  );
}
