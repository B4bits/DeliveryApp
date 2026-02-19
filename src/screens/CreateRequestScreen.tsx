import React, { useState } from 'react';
import { Alert, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../navigation/AppNavigator';
import { useOrders } from '../context/OrdersContext';

export function CreateRequestScreen({ navigation }: NativeStackScreenProps<RootStackParamList, 'CreateRequest'>) {
  const { createOrder } = useOrders();
  const [recipientName, setRecipientName] = useState('');
  const [address, setAddress] = useState('');
  const [contactInfo, setContactInfo] = useState('');

  const submit = async () => {
    if (!recipientName || !address || !contactInfo) {
      Alert.alert('Missing fields', 'Please fill in all form fields.');
      return;
    }

    const order = await createOrder({ recipientName, address, contactInfo });
    navigation.replace('PaymentSelection', { orderId: order.id });
  };

  return (
    <View style={styles.container}>
      <Text style={styles.label}>Recipient Name</Text>
      <TextInput value={recipientName} onChangeText={setRecipientName} style={styles.input} />

      <Text style={styles.label}>Address</Text>
      <TextInput value={address} onChangeText={setAddress} style={styles.input} />

      <Text style={styles.label}>Contact Information</Text>
      <TextInput value={contactInfo} onChangeText={setContactInfo} style={styles.input} keyboardType="phone-pad" />

      <TouchableOpacity style={styles.button} onPress={() => void submit()}>
        <Text style={styles.buttonText}>Create Shipment</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    gap: 8,
    backgroundColor: '#fff',
  },
  label: {
    fontWeight: '600',
  },
  input: {
    borderWidth: 1,
    borderColor: '#d1d5db',
    borderRadius: 10,
    padding: 10,
    marginBottom: 8,
  },
  button: {
    backgroundColor: '#2563eb',
    paddingVertical: 12,
    borderRadius: 10,
    marginTop: 16,
  },
  buttonText: {
    color: '#fff',
    textAlign: 'center',
    fontWeight: '700',
  },
});
