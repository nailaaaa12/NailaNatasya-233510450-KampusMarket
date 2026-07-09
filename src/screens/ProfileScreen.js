import React from 'react';
import { View, Text, StyleSheet, Image } from 'react-native';
import AppButton from '../components/AppButton';
import { useAuth } from '../context/AuthContext';

export default function ProfileScreen() {
  const { user, logout } = useAuth();

  return (
    <View style={styles.container}>
      <Image source={{ uri: user?.image || 'https://dummyjson.com/icon/user/128' }} style={styles.avatar} />
      <Text style={styles.name}>{user?.firstName} {user?.lastName}</Text>
      <Text style={styles.email}>{user?.email}</Text>
      <AppButton title="Keluar" variant="secondary" onPress={logout} style={styles.button} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FFF9F6', alignItems: 'center', justifyContent: 'center', padding: 24 },
  avatar: { width: 100, height: 100, borderRadius: 50, marginBottom: 16, backgroundColor: '#F5E6E0' },
  name: { fontSize: 18, fontWeight: '700', color: '#4A3226' },
  email: { fontSize: 13, color: '#B08968', marginTop: 4, marginBottom: 24 },
  button: { width: 160 },
});
