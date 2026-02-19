import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { OrderListScreen } from '../screens/OrderListScreen';
import { CreateRequestScreen } from '../screens/CreateRequestScreen';
import { PaymentSelectionScreen } from '../screens/PaymentSelectionScreen';
import { OrderDetailsScreen } from '../screens/OrderDetailsScreen';
import { TrackingScreen } from '../screens/TrackingScreen';

export type RootStackParamList = {
  OrderHub: undefined;
  CreateRequest: undefined;
  PaymentSelection: { orderId: string };
  OrderDetails: { orderId: string };
  Tracking: { orderId: string };
};

const Stack = createNativeStackNavigator<RootStackParamList>();

export function AppNavigator() {
  return (
    <Stack.Navigator>
      <Stack.Screen name="OrderHub" component={OrderListScreen} options={{ title: 'Orders' }} />
      <Stack.Screen name="CreateRequest" component={CreateRequestScreen} options={{ title: 'Create Delivery Request' }} />
      <Stack.Screen name="PaymentSelection" component={PaymentSelectionScreen} options={{ title: 'Payment Selection' }} />
      <Stack.Screen name="OrderDetails" component={OrderDetailsScreen} options={{ title: 'Order Details' }} />
      <Stack.Screen name="Tracking" component={TrackingScreen} options={{ title: 'Live Tracking' }} />
    </Stack.Navigator>
  );
}
