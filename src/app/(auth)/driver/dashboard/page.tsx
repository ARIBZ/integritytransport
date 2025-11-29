'use client';

import { useState } from 'react';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { orders as allOrders, transportationOptions } from '@/lib/data';
import { MapPin, Package, Truck, Loader2 } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import type { Order } from '@/lib/types';

export default function DriverDashboardPage() {
  const { toast } = useToast();
  const [availableOrders, setAvailableOrders] = useState<Order[]>(
    allOrders.filter((order) => order.status === 'pending')
  );
  const [loadingOrderId, setLoadingOrderId] = useState<string | null>(null);

  const handleAcceptOrder = (orderId: string) => {
    setLoadingOrderId(orderId);
    setTimeout(() => {
      setAvailableOrders((prevOrders) =>
        prevOrders.filter((order) => order.id !== orderId)
      );
      setLoadingOrderId(null);
      toast({
        title: 'Order Accepted!',
        description: 'The order has been added to your deliveries.',
      });
    }, 1000);
  };
  
  const getTransportIcon = (mode: Order['transportationMode']) => {
    const transport = transportationOptions.find(opt => opt.value === mode);
    return transport ? <transport.icon className="h-5 w-5" /> : <Truck className="h-5 w-5" />;
  }

  return (
    <div className="space-y-6">
        <h1 className="text-2xl font-bold font-headline">Available Orders</h1>
        {availableOrders.length > 0 ? (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {availableOrders.map((order) => (
            <Card key={order.id} className="flex flex-col">
              <CardHeader>
                <div className="flex justify-between items-start">
                    <div>
                        <CardTitle>Order #{order.id.slice(-4)}</CardTitle>
                        <CardDescription>{order.packageDetails}</CardDescription>
                    </div>
                    <Badge variant="outline">{order.transportationMode}</Badge>
                </div>
              </CardHeader>
              <CardContent className="flex-grow space-y-4">
                <div className="flex items-start gap-3">
                    <MapPin className="h-5 w-5 mt-1 text-muted-foreground" />
                    <div>
                        <p className="font-semibold text-sm">From</p>
                        <p className="text-muted-foreground text-sm">{order.pickupLocation}</p>
                    </div>
                </div>
                <div className="flex items-start gap-3">
                    <MapPin className="h-5 w-5 mt-1 text-accent" />
                    <div>
                        <p className="font-semibold text-sm">To</p>
                        <p className="text-muted-foreground text-sm">{order.deliveryLocation}</p>
                    </div>
                </div>
                <Separator />
                <div className="flex justify-between items-center text-sm">
                    <div className="flex items-center gap-2 text-muted-foreground">
                        {getTransportIcon(order.transportationMode)}
                        <span>{order.transportationMode}</span>
                    </div>
                    <div className="font-bold text-lg text-primary">
                        ₦{order.price.toLocaleString()}
                    </div>
                </div>
              </CardContent>
              <CardFooter>
                <Button className="w-full" onClick={() => handleAcceptOrder(order.id)} disabled={loadingOrderId === order.id}>
                  {loadingOrderId === order.id && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                  Accept Order
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
        ) : (
            <Card className="text-center py-12">
                <CardContent>
                    <Package className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
                    <h3 className="text-xl font-semibold">No Available Orders</h3>
                    <p className="text-muted-foreground mt-2">Check back soon for new delivery requests.</p>
                </CardContent>
            </Card>
        )}
    </div>
  );
}
