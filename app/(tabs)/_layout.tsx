import { Text } from 'react-native';
import { Tabs } from 'expo-router';

export default function TabLayout() {
  return (
    <Tabs screenOptions={{ headerShown: false }}>
      <Tabs.Screen name="index" options={{ title: 'Home', tabBarIcon: ({ color }) => <Text>🏠</Text> }} />
      <Tabs.Screen name="consults" options={{ title: 'Consults', tabBarIcon: ({ color }) => <Text>📱</Text> }} />
      <Tabs.Screen name="profile" options={{ title: 'Profile', tabBarIcon: ({ color }) => <Text>👤</Text> }} />
    </Tabs>
  );
}
