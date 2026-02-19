import { secureGet } from './apiClient';
import { Order } from '../types/order';

interface RemoteOrderResponse {
  orders: Order[];
}

const FALLBACK_ORDERS: Order[] = [
  {
    id: 'ORD-1001',
    senderName: 'Central Warehouse',
    recipientName: 'Aarav Kapoor',
    address: '101 Main Street',
    contactInfo: '+1-111-222-3333',
    deliveryStatus: 'In Transit',
    paymentMethod: 'Online',
    paymentStatus: 'Paid',
    isSynced: true,
    createdAt: Date.now() - 3600000,
    lastKnownLocation: {
      latitude: 37.7749,
      longitude: -122.4194,
      timestamp: Date.now() - 10000,
    },
  },
  {
    id: 'ORD-1002',
    senderName: 'Central Warehouse',
    recipientName: 'Mia Johnson',
    address: '45 Sunset Blvd',
    contactInfo: '+1-222-333-4444',
    deliveryStatus: 'Pending',
    paymentMethod: 'COD',
    paymentStatus: 'Unpaid',
    isSynced: true,
    createdAt: Date.now() - 7200000,
  },
];

export async function fetchRemoteOrders(): Promise<Order[]> {
  try {
    const response = await secureGet<RemoteOrderResponse>('/5f08f88f-bf4f-45f9-9e7c-4f72df257a4c');
    return response.orders ?? FALLBACK_ORDERS;
  } catch {
    return FALLBACK_ORDERS;
  }
}
