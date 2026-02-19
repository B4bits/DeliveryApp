import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../navigation/AppNavigator';
import { useOrders } from '../context/OrdersContext';

export function OrderDetailsScreen({ route }: NativeStackScreenProps<RootStackParamList, 'OrderDetails'>) {
  const { orderId } = route.params;
  const { orders } = useOrders();

  const order = orders.find((item) => item.id === orderId);

  if (!order) {
    return (
      <View style={styles.container}>
        <Text>Order not found.</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{order.id}</Text>
      <Text>Recipient: {order.recipientName}</Text>
      <Text>Address: {order.address}</Text>
      <Text>Contact: {order.contactInfo}</Text>
      <Text>Delivery Status: {order.deliveryStatus}</Text>
      <Text>Payment Method: {order.paymentMethod ?? 'Not selected'}</Text>
      <Text>Payment Status: {order.paymentStatus}</Text>
      <Text>Sync Status: {order.isSynced ? 'Synced' : 'Pending Sync'}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    padding: 16,
    gap: 8,
  },
  title: {
    fontSize: 22,
    fontWeight: '700',
    marginBottom: 8,
  },
});
