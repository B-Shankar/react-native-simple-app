import { View, Text, StyleSheet, Pressable } from 'react-native';
import { router } from 'expo-router';

export default function Landing() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>HealthConnect</Text>
      <Text style={styles.subtitle}>
        Connecting patients and doctors effortlessly
      </Text>

      <Pressable style={styles.primaryBtn} onPress={() => router.push('/register')}>
        <Text style={styles.primaryText}>Register</Text>
      </Pressable>

      <Pressable style={styles.secondaryBtn} onPress={() => router.push('/login')}>
        <Text style={styles.secondaryText}>Login</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 24 },
  title: { fontSize: 38, fontWeight: 'bold', marginBottom: 10 },
  subtitle: { fontSize: 16, color: '#666', marginBottom: 40, textAlign: 'center' },
  primaryBtn: {
    backgroundColor: '#2563EB',
    paddingVertical: 14,
    paddingHorizontal: 60,
    borderRadius: 12,
    marginBottom: 15,
  },
  primaryText: { color: '#fff', fontWeight: '600' },
  secondaryBtn: {
    borderWidth: 1,
    borderColor: '#2563EB',
    paddingVertical: 14,
    paddingHorizontal: 60,
    borderRadius: 12,
  },
  secondaryText: { color: '#2563EB', fontWeight: '600' },
});