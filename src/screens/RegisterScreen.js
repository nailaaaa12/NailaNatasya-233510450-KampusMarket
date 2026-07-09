import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, Alert, KeyboardAvoidingView, Platform } from 'react-native';
import AppButton from '../components/AppButton';
import InputField from '../components/InputField';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function RegisterScreen({ navigation }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const validate = () => {
    const newErrors = {};
    if (!name.trim()) newErrors.name = 'Nama wajib diisi';
    if (!email.trim()) newErrors.email = 'Email wajib diisi';
    else if (!EMAIL_REGEX.test(email.trim())) newErrors.email = 'Format email tidak valid';
    if (!password) newErrors.password = 'Password wajib diisi';
    else if (password.length < 6) newErrors.password = 'Password minimal 6 karakter';
    if (confirmPassword !== password) newErrors.confirmPassword = 'Konfirmasi password tidak sama';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleRegister = () => {
    if (!validate()) return;
    setLoading(true);
    // DummyJSON tidak punya endpoint register asli, jadi disimulasikan lalu diarahkan ke Login.
    setTimeout(() => {
      setLoading(false);
      Alert.alert('Pendaftaran Berhasil', 'Silakan login menggunakan akun uji DummyJSON.', [
        { text: 'OK', onPress: () => navigation.navigate('Login') },
      ]);
    }, 800);
  };

  return (
    <KeyboardAvoidingView style={styles.flex} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <ScrollView contentContainerStyle={styles.container}>
        <Text style={styles.title}>Daftar Akun</Text>
        <View style={styles.form}>
          <InputField label="Nama Lengkap" value={name} onChangeText={setName} placeholder="Nama kamu" error={errors.name} />
          <InputField label="Email" value={email} onChangeText={setEmail} placeholder="nama@email.com" keyboardType="email-address" error={errors.email} />
          <InputField label="Password" value={password} onChangeText={setPassword} placeholder="Minimal 6 karakter" secureTextEntry error={errors.password} />
          <InputField label="Konfirmasi Password" value={confirmPassword} onChangeText={setConfirmPassword} placeholder="Ulangi password" secureTextEntry error={errors.confirmPassword} />
          <AppButton title="Daftar" onPress={handleRegister} loading={loading} style={styles.button} />
          <AppButton title="Sudah punya akun? Masuk" variant="secondary" onPress={() => navigation.goBack()} />
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1, backgroundColor: '#FFF9F6' },
  container: { flexGrow: 1, justifyContent: 'center', paddingHorizontal: 24, paddingVertical: 40 },
  title: { fontSize: 24, fontWeight: '800', color: '#8B5E3C', textAlign: 'center', marginBottom: 28 },
  form: { width: '100%' },
  button: { marginTop: 8, marginBottom: 12 },
});
