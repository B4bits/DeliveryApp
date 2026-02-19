import React from 'react';
import { FlatList, RefreshControl, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../navigation/AppNavigator';
import { useOrders } from '../context/OrdersContext';
import { OrderCard } from '../components/OrderCard';

export function OrderListScreen({ navigation }: NativeStackScreenProps<RootStackParamList, 'OrderHub'>) {
  const { orders, loading, refreshOrders, isConnected } = useOrders();

  return (
    <View style={styles.container}>
      <Text style={styles.connection}>{isConnected ? 'Online' : 'Offline mode: local orders only'}</Text>
      <FlatList
        data={orders}
        keyExtractor={(item) => item.id}
        refreshControl={<RefreshControl refreshing={loading} onRefresh={() => void refreshOrders()} />}
        renderItem={({ item }) => (
          <OrderCard
            order={item}
            onPress={() =>
              navigation.navigate(item.deliveryStatus === 'In Transit' ? 'Tracking' : 'OrderDetails', {
                orderId: item.id,
              })
            }
          />
        )}
      />

      <TouchableOpacity style={styles.fab} onPress={() => navigation.navigate('CreateRequest')}>
        <Text style={styles.fabText}>+ Create Request</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f3f4f6',
    padding: 16,
  },
  connection: {
    marginBottom: 12,
    color: '#6b7280',
  },
  fab: {
    position: 'absolute',
    right: 20,
    bottom: 24,
    backgroundColor: '#2563eb',
    borderRadius: 999,
    paddingHorizontal: 16,
    paddingVertical: 12,
    elevation: 2,
  },
  fabText: {
    color: '#fff',
    fontWeight: '700',
  },
});
