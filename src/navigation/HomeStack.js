import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import HomeScreen from '../screens/HomeScreen';
import ProductDetailScreen from '../screens/ProductDetailScreen';

const Stack = createNativeStackNavigator();

export default function HomeStack() {
  return (
    <Stack.Navigator
      screenOptions={{
        headerStyle: { backgroundColor: '#F5E6E0' },
        headerTintColor: '#4A3226',
        headerTitleStyle: { fontWeight: '600' },
      }}
    >
      <Stack.Screen name="Katalog" component={HomeScreen} options={{ title: 'KampusMarket' }} />
      <Stack.Screen name="ProductDetail" component={ProductDetailScreen} options={{ title: 'Detail Produk' }} />
    </Stack.Navigator>
  );
}
