import { View, Text, StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

export default function Home() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Welcome to HealthConnect 🏥</Text>
    </View>
  );
}

const insets = useSafeAreaInsets();

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingBottom: insets.bottom + 90
  },
  title: { fontSize: 22, fontWeight: '600' },
});