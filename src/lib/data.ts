import type {
  User,
  Order,
  TransportationOption,
  UserRole,
  OrderStatus,
} from '@/lib/types';
import {
  Bicycle,
  Bike,
  Car,
  Truck,
  Drone,
  User as UserIcon,
  Package,
  Clock,
  DollarSign,
} from 'lucide-react';

export const users: User[] = [
  {
    id: 'usr_1',
    name: 'Tunde Adebayo',
    email: 'tunde@example.com',
    role: 'customer',
    avatarUrl: 'https://picsum.photos/seed/avatar1/100/100',
    registeredAt: '2023-10-01',
  },
  {
    id: 'usr_2',
    name: 'Chioma Nwosu',
    email: 'chioma@example.com',
    role: 'customer',
    avatarUrl: 'https://picsum.photos/seed/avatar2/100/100',
    registeredAt: '2023-10-15',
  },
  {
    id: 'usr_3',
    name: 'Musa Ibrahim',
    email: 'musa@driver.com',
    role: 'driver',
    avatarUrl: 'https://picsum.photos/seed/avatar3/100/100',
    registeredAt: '2023-09-20',
  },
  {
    id: 'usr_4',
    name: 'Funke Ojo',
    email: 'funke@driver.com',
    role: 'driver',
    avatarUrl: 'https://picsum.photos/seed/avatar4/100/100',
    registeredAt: '2023-11-05',
  },
  {
    id: 'usr_5',
    name: 'Admin User',
    email: 'admin@lagosconnect.com',
    role: 'admin',
    avatarUrl: 'https://picsum.photos/seed/avatar5/100/100',
    registeredAt: '2023-01-01',
  },
];

export const orders: Order[] = [
  {
    id: 'ord_1',
    customerId: 'usr_1',
    customerName: 'Tunde Adebayo',
    pickupLocation: 'Ikeja City Mall, Ikeja',
    deliveryLocation: 'The Palms Shopping Mall, Lekki',
    packageDetails: '1x Laptop Box',
    transportationMode: 'car',
    price: 3500,
    status: 'pending',
    orderDate: '2024-07-28T10:00:00Z',
    estimatedDelivery: '2024-07-28T12:30:00Z',
  },
  {
    id: 'ord_2',
    customerId: 'usr_2',
    customerName: 'Chioma Nwosu',
    driverId: 'usr_3',
    driverName: 'Musa Ibrahim',
    pickupLocation: 'Yaba Market, Yaba',
    deliveryLocation: 'Surulere, Lagos',
    packageDetails: 'Small Documents Envelope',
    transportationMode: 'motorbike',
    price: 1500,
    status: 'in-transit',
    orderDate: '2024-07-28T09:30:00Z',
    estimatedDelivery: '2024-07-28T10:15:00Z',
  },
  {
    id: 'ord_3',
    customerId: 'usr_1',
    customerName: 'Tunde Adebayo',
    driverId: 'usr_4',
    driverName: 'Funke Ojo',
    pickupLocation: 'Apapa Port',
    deliveryLocation: 'Ikorodu',
    packageDetails: 'Construction Materials',
    transportationMode: 'truck',
    price: 25000,
    status: 'delivered',
    orderDate: '2024-07-27T14:00:00Z',
    estimatedDelivery: '2024-07-27T18:00:00Z',
  },
  {
    id: 'ord_4',
    customerId: 'usr_2',
    customerName: 'Chioma Nwosu',
    pickupLocation: 'Victoria Island',
    deliveryLocation: 'Ikoyi',
    packageDetails: 'Urgent Medical Supplies',
    transportationMode: 'drone',
    price: 5000,
    status: 'pending',
    orderDate: '2024-07-28T11:00:00Z',
    estimatedDelivery: '2024-07-28T11:20:00Z',
  },
];

export const transportationOptions: TransportationOption[] = [
  {
    value: 'bicycle',
    label: 'Bicycle',
    description: 'Short distances, small packages',
    icon: Bicycle,
  },
  {
    value: 'motorbike',
    label: 'Motorbike',
    description: 'Quick delivery for small items',
    icon: Bike,
  },
  {
    value: 'car',
    label: 'Car',
    description: 'Medium packages, city-wide',
    icon: Car,
  },
  {
    value: 'truck',
    label: 'Truck',
    description: 'Large & heavy items',
    icon: Truck,
  },
  {
    value: 'drone',
    label: 'Drone',
    description: 'Urgent, lightweight & small items',
    icon: Drone,
  },
];

export const userRoles: { value: UserRole; label: string }[] = [
  { value: 'customer', label: 'Customer' },
  { value: 'driver', label: 'Driver / Courier' },
  { value: 'admin', label: 'Administrator' },
];

export const statusColors: Record<OrderStatus, string> = {
  pending: 'bg-yellow-500',
  accepted: 'bg-blue-500',
  'in-transit': 'bg-purple-500',
  delivered: 'bg-green-500',
  cancelled: 'bg-red-500',
};

export const dashboardStats = [
  {
    title: 'Total Users',
    value: '1,254',
    change: '+12%',
    icon: UserIcon,
  },
  {
    title: 'Total Orders',
    value: '5,678',
    change: '+8.5%',
    icon: Package,
  },
  {
    title: 'Avg. Delivery Time',
    value: '45 mins',
    change: '-3.2%',
    icon: Clock,
  },
  {
    title: 'Total Revenue',
    value: '₦10.2M',
    change: '+15%',
    icon: DollarSign,
  },
];
