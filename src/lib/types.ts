import type { LucideIcon } from 'lucide-react';

export type UserRole = 'customer' | 'driver' | 'admin';

export type User = {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatarUrl: string;
  registeredAt: string;
};

export type TransportationMode =
  | 'bicycle'
  | 'motorbike'
  | 'car'
  | 'truck'
  | 'drone';

export type OrderStatus =
  | 'pending'
  | 'accepted'
  | 'in-transit'
  | 'delivered'
  | 'cancelled';

export type Order = {
  id: string;
  customerId: string;
  customerName: string;
  driverId?: string;
  driverName?: string;
  pickupLocation: string;
  deliveryLocation: string;
  packageDetails: string;
  transportationMode: TransportationMode;
  price: number;
  status: OrderStatus;
  orderDate: string;
  estimatedDelivery: string;
};

export type TransportationOption = {
  value: TransportationMode;
  label: string;
  description: string;
  icon: LucideIcon;
};
