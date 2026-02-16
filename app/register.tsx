import { View, Text, TextInput, StyleSheet, Pressable } from 'react-native';
import { useState } from 'react';
import { router } from 'expo-router';

export default function Register() {
  const [email, setEmail] = useState('');
  const [passcode, setPasscode] = useState('');

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Register</Text>

      <TextInput
        placeholder="Email"
        style={styles.input}
        value={email}
        onChangeText={setEmail}
      />

      <TextInput
        placeholder="Passcode"
        secureTextEntry
        style={styles.input}
        value={passcode}
        onChangeText={setPasscode}
      />

      <Pressable style={styles.button} onPress={() => router.replace('/(app)/home')}>
        <Text style={styles.buttonText}>Create Account</Text>
      </Pressable>

      <Pressable onPress={() => router.push('/login')}>
        <Text style={styles.link}>Already registered? Login</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 24, justifyContent: 'center' },
  title: { fontSize: 30, fontWeight: 'bold', marginBottom: 30 },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    padding: 12,
    borderRadius: 10,
    marginBottom: 20,
  },
  button: {
    backgroundColor: '#2563EB',
    padding: 14,
    borderRadius: 12,
    marginBottom: 15,
  },
  buttonText: { color: '#fff', textAlign: 'center', fontWeight: '600' },
  link: { color: '#2563EB', textAlign: 'center' },
});