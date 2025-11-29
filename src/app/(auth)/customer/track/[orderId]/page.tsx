import Image from 'next/image';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { orders } from '@/lib/data';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { statusColors } from '@/lib/data';
import {
  MapPin,
  Package,
  User,
  Clock,
} from 'lucide-react';
import { notFound } from 'next/navigation';

export default function TrackOrderPage({
  params,
}: {
  params: { orderId: string };
}) {
  // In a real app, you would fetch the order by ID.
  // We'll use the first order from our mock data for demonstration.
  const order = orders.find(o => o.status === 'in-transit');
  const mapImage = PlaceHolderImages.find((img) => img.id === 'map');

  if (!order) {
    notFound();
  }

  return (
    <div className="grid lg:grid-cols-3 gap-6">
      <div className="lg:col-span-2">
        <Card>
          <CardHeader>
            <CardTitle>Live Tracking</CardTitle>
            <CardDescription>
              Your order is on its way!
            </CardDescription>
          </CardHeader>
          <CardContent>
            {mapImage && (
              <div className="aspect-[4/3] w-full bg-muted rounded-md overflow-hidden">
                <Image
                  src={mapImage.imageUrl}
                  alt={mapImage.description}
                  width={1200}
                  height={800}
                  className="w-full h-full object-cover"
                  data-ai-hint={mapImage.imageHint}
                />
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      <div>
        <Card>
          <CardHeader>
            <div className="flex justify-between items-center">
              <CardTitle>Order Details</CardTitle>
              <Badge
                className={`text-white ${
                  statusColors[order.status] || 'bg-gray-400'
                }`}
              >
                {order.status}
              </Badge>
            </div>
            <CardDescription>Order ID: {order.id}</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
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
            <div className="space-y-3 text-sm">
                <div className="flex items-center gap-3">
                    <Package className="h-5 w-5 text-muted-foreground" />
                    <span>{order.packageDetails}</span>
                </div>
                <div className="flex items-center gap-3">
                    <User className="h-5 w-5 text-muted-foreground" />
                    <span>Driver: {order.driverName}</span>
                </div>
                <div className="flex items-center gap-3">
                    <Clock className="h-5 w-5 text-muted-foreground" />
                    <span>Est. Delivery: {new Date(order.estimatedDelivery).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
