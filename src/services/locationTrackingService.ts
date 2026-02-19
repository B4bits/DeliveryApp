import * as Location from 'expo-location';
import * as TaskManager from 'expo-task-manager';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { STORAGE_KEYS } from '../constants/storageKeys';
import { LocationPoint } from '../types/order';

export const LOCATION_TASK_NAME = 'delivery-background-location-task';

TaskManager.defineTask(LOCATION_TASK_NAME, async ({ data, error }: { data?: unknown; error?: TaskManager.TaskManagerError | null }) => {
  if (error || !data) return;

  const { locations } = data as { locations: Location.LocationObject[] };
  if (!locations.length) return;

  const latestPoint: LocationPoint = {
    latitude: locations[0].coords.latitude,
    longitude: locations[0].coords.longitude,
    timestamp: locations[0].timestamp,
  };

  const raw = (await AsyncStorage.getItem(STORAGE_KEYS.trackingHistory)) ?? '[]';
  const history = JSON.parse(raw) as LocationPoint[];
  const capped = [...history, latestPoint].slice(-200);

  await AsyncStorage.setItem(STORAGE_KEYS.trackingHistory, JSON.stringify(capped));
});

export async function requestTrackingPermissions(): Promise<boolean> {
  const foreground = await Location.requestForegroundPermissionsAsync();
  if (foreground.status !== 'granted') return false;

  const background = await Location.requestBackgroundPermissionsAsync();
  return background.status === 'granted';
}

export async function startBackgroundTracking(): Promise<void> {
  const hasStarted = await Location.hasStartedLocationUpdatesAsync(LOCATION_TASK_NAME);
  if (hasStarted) return;

  await Location.startLocationUpdatesAsync(LOCATION_TASK_NAME, {
    accuracy: Location.Accuracy.Balanced,
    distanceInterval: 50,
    timeInterval: 30000,
    pausesUpdatesAutomatically: true,
    showsBackgroundLocationIndicator: true,
    foregroundService: {
      notificationTitle: 'Delivery tracking active',
      notificationBody: 'Tracking in-transit shipments in background',
    },
  });
}

export async function stopBackgroundTracking(): Promise<void> {
  const hasStarted = await Location.hasStartedLocationUpdatesAsync(LOCATION_TASK_NAME);
  if (!hasStarted) return;

  await Location.stopLocationUpdatesAsync(LOCATION_TASK_NAME);
}

export async function readTrackingHistory(): Promise<LocationPoint[]> {
  const raw = await AsyncStorage.getItem(STORAGE_KEYS.trackingHistory);
  return raw ? (JSON.parse(raw) as LocationPoint[]) : [];
}
