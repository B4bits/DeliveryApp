import { Order } from '../types/order';

export function mergeOrders(remoteOrders: Order[], localOrders: Order[]): Order[] {
  const index = new Map<string, Order>();

  [...remoteOrders, ...localOrders].forEach((order) => {
    const existing = index.get(order.id);
    if (!existing || existing.createdAt < order.createdAt) {
      index.set(order.id, order);
    }
  });

  return [...index.values()].sort((a, b) => b.createdAt - a.createdAt);
}
