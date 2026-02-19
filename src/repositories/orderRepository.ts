import AsyncStorage from '@react-native-async-storage/async-storage';
import { STORAGE_KEYS } from '../constants/storageKeys';
import { Order } from '../types/order';

export async function loadLocalOrders(): Promise<Order[]> {
  const raw = await AsyncStorage.getItem(STORAGE_KEYS.orders);
  if (!raw) return [];

  try {
    return JSON.parse(raw) as Order[];
  } catch {
    return [];
  }
}

export async function saveLocalOrders(orders: Order[]): Promise<void> {
  await AsyncStorage.setItem(STORAGE_KEYS.orders, JSON.stringify(orders));
}
