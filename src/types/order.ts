export type DeliveryStatus = 'Pending' | 'In Transit' | 'Delivered' | 'Cancelled';
export type PaymentMethod = 'Online' | 'COD' | null;
export type PaymentStatus = 'Unpaid' | 'Pending' | 'Paid';

export interface LocationPoint {
  latitude: number;
  longitude: number;
  timestamp: number;
}

export interface Order {
  id: string;
  senderName: string;
  recipientName: string;
  address: string;
  contactInfo: string;
  deliveryStatus: DeliveryStatus;
  paymentMethod: PaymentMethod;
  paymentStatus: PaymentStatus;
  isSynced: boolean;
  createdAt: number;
  lastKnownLocation?: LocationPoint;
}
