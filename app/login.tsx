import { View, Text, TextInput, StyleSheet, Pressable, Alert } from 'react-native';
import { useState } from 'react';
import { router } from 'expo-router';

export default function Login() {
  const [passcode, setPasscode] = useState('');

  const handleLogin = () => {
    if (passcode === '1234') {
      router.replace('/(app)/home');
    } else {
      Alert.alert('Invalid Passcode', 'Passcode must be 1234');
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Login</Text>

      <TextInput
        placeholder="Enter Passcode"
        secureTextEntry
        style={styles.input}
        value={passcode}
        onChangeText={setPasscode}
      />

      <Pressable style={styles.button} onPress={handleLogin}>
        <Text style={styles.buttonText}>Login</Text>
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
  },
  buttonText: { color: '#fff', textAlign: 'center', fontWeight: '600' },
});