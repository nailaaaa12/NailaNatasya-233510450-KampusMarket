import React, { useState } from 'react';
import { View, TextInput, Text, StyleSheet } from 'react-native';

export default function InputField({
  label, value, onChangeText, placeholder, secureTextEntry = false,
  keyboardType = 'default', error, autoCapitalize = 'none',
}) {
  const [isFocused, setIsFocused] = useState(false);

  return (
    <View style={styles.container}>
      {label ? <Text style={styles.label}>{label}</Text> : null}
      <TextInput
        style={[styles.input, isFocused && styles.inputFocused, error && styles.inputError]}
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor="#B99B84"
        secureTextEntry={secureTextEntry}
        keyboardType={keyboardType}
        autoCapitalize={autoCapitalize}
        onFocus={() => setIsFocused(true)}
        onBlur={() => setIsFocused(false)}
      />
      {error ? <Text style={styles.errorText}>{error}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { marginBottom: 14, width: '100%' },
  label: { fontSize: 13, fontWeight: '600', color: '#7A5240', marginBottom: 6 },
  input: {
    borderWidth: 1, borderColor: '#E5CFC2', backgroundColor: '#FDF6F3',
    borderRadius: 10, paddingHorizontal: 14, paddingVertical: 12, fontSize: 14, color: '#4A3226',
  },
  inputFocused: { borderColor: '#B08968' },
  inputError: { borderColor: '#D9534F' },
  errorText: { color: '#D9534F', fontSize: 12, marginTop: 4 },
});
