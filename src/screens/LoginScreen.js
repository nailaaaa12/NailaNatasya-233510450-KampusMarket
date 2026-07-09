import React, { useState } from 'react';
import { View, Text, StyleSheet, KeyboardAvoidingView, Platform, ScrollView, Alert } from 'react-native';
import AppButton from '../components/AppButton';
import InputField from '../components/InputField';
import { useAuth } from '../context/AuthContext';
import { loginUser } from '../api/productApi';

export default function LoginScreen({ navigation }) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();

  const validate = () => {
    const newErrors = {};
    if (!username.trim()) newErrors.username = 'Username wajib diisi';
    if (!password) newErrors.password = 'Password wajib diisi';
    else if (password.length < 6) newErrors.password = 'Password minimal 6 karakter';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleLogin = async () => {
    if (!validate()) return;
    setLoading(true);
    try {
      const userData = await loginUser(username.trim(), password);
      login(userData);
    } catch (err) {
      Alert.alert('Login Gagal', err.message || 'Periksa kembali username dan password.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView style={styles.flex} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <ScrollView contentContainerStyle={styles.container}>
        <Text style={styles.logo}>KampusMarket</Text>
        <Text style={styles.subtitle}>Jual beli barang bekas mahasiswa</Text>

        <View style={styles.form}>
          <InputField label="Username" value={username} onChangeText={setUsername} placeholder="Masukkan username" error={errors.username} />
          <InputField label="Password" value={password} onChangeText={setPassword} placeholder="Masukkan password" secureTextEntry error={errors.password} />
          <AppButton title="Masuk" onPress={handleLogin} loading={loading} style={styles.button} />
          <AppButton title="Belum punya akun? Daftar" variant="secondary" onPress={() => navigation.navigate('Register')} />
          <Text style={styles.hint}>Akun uji DummyJSON — username: emilys, password: emilyspass</Text>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1, backgroundColor: '#FFF9F6' },
  container: { flexGrow: 1, justifyContent: 'center', paddingHorizontal: 24, paddingVertical: 40 },
  logo: { fontSize: 28, fontWeight: '800', color: '#8B5E3C', textAlign: 'center' },
  subtitle: { fontSize: 13, color: '#B08968', textAlign: 'center', marginTop: 4, marginBottom: 32 },
  form: { width: '100%' },
  button: { marginTop: 8, marginBottom: 12 },
  hint: { fontSize: 11, color: '#B99B84', textAlign: 'center', marginTop: 16 },
});
