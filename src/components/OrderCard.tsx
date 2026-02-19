import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Order } from '../types/order';

interface OrderCardProps {
  order: Order;
  onPress: () => void;
}

export function OrderCard({ order, onPress }: OrderCardProps) {
  return (
    <Pressable onPress={onPress} style={styles.card}>
      <View style={styles.row}>
        <Text style={styles.id}>{order.id}</Text>
        {!order.isSynced && <Text style={styles.pending}>Pending Sync</Text>}
      </View>
      <Text>Sender: {order.senderName}</Text>
      <Text>Recipient: {order.recipientName}</Text>
      <Text>Status: {order.deliveryStatus}</Text>
      <Text>Payment: {order.paymentMethod ?? 'Unselected'} ({order.paymentStatus})</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 12,
    marginVertical: 8,
    borderWidth: 1,
    borderColor: '#e5e7eb',
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 6,
  },
  id: {
    fontWeight: '700',
  },
  pending: {
    color: '#f97316',
    fontWeight: '700',
  },
});
