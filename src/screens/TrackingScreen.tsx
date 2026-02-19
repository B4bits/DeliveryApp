import React, { useEffect, useMemo, useState } from 'react';
import { Alert, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import MapView, { Marker } from 'react-native-maps';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../navigation/AppNavigator';
import { useOrders } from '../context/OrdersContext';
import {
  requestTrackingPermissions,
  startBackgroundTracking,
  stopBackgroundTracking,
} from '../services/locationTrackingService';

const routePoints = [
  { latitude: 37.7749, longitude: -122.4194 },
  { latitude: 37.7765, longitude: -122.4174 },
  { latitude: 37.7787, longitude: -122.4153 },
  { latitude: 37.7802, longitude: -122.4128 },
  { latitude: 37.7824, longitude: -122.4106 },
];

export function TrackingScreen({ route, navigation }: NativeStackScreenProps<RootStackParamList, 'Tracking'>) {
  const { orderId } = route.params;
  const { orders, markDelivered } = useOrders();
  const order = useMemo(() => orders.find((item) => item.id === orderId), [orders, orderId]);

  const [pointIndex, setPointIndex] = useState(0);

  useEffect(() => {
    const enableTracking = async () => {
      const granted = await requestTrackingPermissions();
      if (!granted) {
        Alert.alert('Location permission required', 'Background tracking requires foreground and background location access.');
        return;
      }
      await startBackgroundTracking();
    };

    void enableTracking();

    return () => {
      void stopBackgroundTracking();
    };
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setPointIndex((index) => (index + 1) % routePoints.length);
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  if (!order) {
    return (
      <View style={styles.center}>
        <Text>Order not found.</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <MapView
        style={styles.map}
        initialRegion={{
          ...routePoints[0],
          latitudeDelta: 0.02,
          longitudeDelta: 0.02,
        }}
      >
        <Marker coordinate={routePoints[pointIndex]} title={`Vehicle: ${order.id}`} />
      </MapView>
      <View style={styles.footer}>
        <Text>Status: {order.deliveryStatus}</Text>
        <Text>
          Tracking point: {pointIndex + 1} / {routePoints.length}
        </Text>
        <TouchableOpacity
          style={styles.button}
          onPress={async () => {
            await markDelivered(orderId);
            navigation.replace('OrderDetails', { orderId });
          }}
        >
          <Text style={styles.buttonText}>Mark Delivered</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  map: {
    flex: 1,
  },
  footer: {
    backgroundColor: '#fff',
    padding: 16,
    gap: 6,
  },
  button: {
    marginTop: 8,
    backgroundColor: '#16a34a',
    borderRadius: 10,
    padding: 12,
  },
  buttonText: {
    color: '#fff',
    textAlign: 'center',
    fontWeight: '700',
  },
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
});
