import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { Order, PaymentMethod } from '../types/order';
import { loadLocalOrders, saveLocalOrders } from '../repositories/orderRepository';
import { fetchRemoteOrders } from '../services/orderApiService';
import { isOnline } from '../services/networkService';
import { mergeOrders } from '../utils/orderMappers';

interface CreateOrderInput {
  recipientName: string;
  address: string;
  contactInfo: string;
}

interface OrdersContextValue {
  orders: Order[];
  loading: boolean;
  lastCreatedOrderId: string | null;
  isConnected: boolean;
  refreshOrders: () => Promise<void>;
  createOrder: (payload: CreateOrderInput) => Promise<Order>;
  assignPayment: (orderId: string, method: PaymentMethod) => Promise<void>;
  markInTransit: (orderId: string) => Promise<void>;
  markDelivered: (orderId: string) => Promise<void>;
}

const OrdersContext = createContext<OrdersContextValue | undefined>(undefined);

export function OrdersProvider({ children }: { children: React.ReactNode }) {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [lastCreatedOrderId, setLastCreatedOrderId] = useState<string | null>(null);
  const [isConnected, setIsConnected] = useState<boolean>(true);

  const persistOrders = useCallback(async (nextOrders: Order[]) => {
    setOrders(nextOrders);
    await saveLocalOrders(nextOrders);
  }, []);

  const refreshOrders = useCallback(async () => {
    setLoading(true);

    const online = await isOnline();
    setIsConnected(online);

    const localOrders = await loadLocalOrders();
    const remoteOrders = online ? await fetchRemoteOrders() : [];

    const merged = mergeOrders(remoteOrders, localOrders);
    await persistOrders(merged);

    setLoading(false);
  }, [persistOrders]);

  useEffect(() => {
    void refreshOrders();
  }, [refreshOrders]);

  const createOrder = useCallback(
    async (payload: CreateOrderInput): Promise<Order> => {
      const online = await isOnline();
      setIsConnected(online);

      const order: Order = {
        id: `ORD-${Math.random().toString(36).slice(2, 10).toUpperCase()}`,
        senderName: 'You',
        recipientName: payload.recipientName,
        address: payload.address,
        contactInfo: payload.contactInfo,
        deliveryStatus: 'Pending',
        paymentMethod: null,
        paymentStatus: online ? 'Pending' : 'Unpaid',
        isSynced: online,
        createdAt: Date.now(),
      };

      const nextOrders = mergeOrders([], [order, ...orders]);
      await persistOrders(nextOrders);
      setLastCreatedOrderId(order.id);
      return order;
    },
    [orders, persistOrders],
  );

  const updateOrder = useCallback(
    async (orderId: string, updater: (order: Order) => Order) => {
      const nextOrders = orders.map((order) => (order.id === orderId ? updater(order) : order));
      await persistOrders(nextOrders);
    },
    [orders, persistOrders],
  );

  const assignPayment = useCallback(
    async (orderId: string, method: PaymentMethod) => {
      await updateOrder(orderId, (order) => ({
        ...order,
        paymentMethod: method,
        paymentStatus: method === 'Online' ? 'Paid' : 'Unpaid',
      }));
    },
    [updateOrder],
  );

  const markInTransit = useCallback(
    async (orderId: string) => {
      await updateOrder(orderId, (order) => ({ ...order, deliveryStatus: 'In Transit' }));
    },
    [updateOrder],
  );

  const markDelivered = useCallback(
    async (orderId: string) => {
      await updateOrder(orderId, (order) => ({ ...order, deliveryStatus: 'Delivered' }));
    },
    [updateOrder],
  );

  const value = useMemo(
    () => ({
      orders,
      loading,
      lastCreatedOrderId,
      isConnected,
      refreshOrders,
      createOrder,
      assignPayment,
      markInTransit,
      markDelivered,
    }),
    [orders, loading, lastCreatedOrderId, isConnected, refreshOrders, createOrder, assignPayment, markInTransit, markDelivered],
  );

  return <OrdersContext.Provider value={value}>{children}</OrdersContext.Provider>;
}

export function useOrders(): OrdersContextValue {
  const context = useContext(OrdersContext);
  if (!context) {
    throw new Error('useOrders must be used inside OrdersProvider');
  }

  return context;
}
