import React from 'react';
import { Alert, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../navigation/AppNavigator';
import { useOrders } from '../context/OrdersContext';

export function PaymentSelectionScreen({ route, navigation }: NativeStackScreenProps<RootStackParamList, 'PaymentSelection'>) {
  const { orderId } = route.params;
  const { assignPayment, markInTransit, isConnected } = useOrders();

  const selectPayment = async (method: 'Online' | 'COD') => {
    if (method === 'Online' && !isConnected) {
      Alert.alert('Offline', 'Online payments are disabled while offline. Choose COD instead.');
      return;
    }

    await assignPayment(orderId, method);
    await markInTransit(orderId);
    navigation.replace('Tracking', { orderId });
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Select Payment Method</Text>
      {!isConnected && <Text style={styles.notice}>You are offline. Online payment is disabled.</Text>}

      <TouchableOpacity
        style={[styles.option, !isConnected && styles.optionDisabled]}
        disabled={!isConnected}
        onPress={() => void selectPayment('Online')}
      >
        <Text style={styles.optionText}>Pay Online</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.option} onPress={() => void selectPayment('COD')}>
        <Text style={styles.optionText}>Cash on Delivery</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: '#fff',
  },
  title: {
    fontSize: 20,
    fontWeight: '700',
    marginBottom: 16,
  },
  notice: {
    color: '#f97316',
    marginBottom: 12,
  },
  option: {
    backgroundColor: '#2563eb',
    borderRadius: 12,
    paddingVertical: 14,
    paddingHorizontal: 16,
    marginBottom: 12,
  },
  optionDisabled: {
    opacity: 0.4,
  },
  optionText: {
    color: '#fff',
    fontWeight: '700',
  },
});
