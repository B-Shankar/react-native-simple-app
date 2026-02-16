import { Slot, Stack } from 'expo-router';
import { useEffect, useState } from 'react';
import { useRouter, useSegments } from 'expo-router';
import { View, ActivityIndicator } from 'react-native';

export default function RootLayout() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const segments = useSegments();
  const router = useRouter();

  useEffect(() => {
    // Simulate auth check (replace with real SecureStore check)
    const checkAuth = async () => {
      setIsLoading(false);
      setIsAuthenticated(false); // Start unauthenticated
    };
    checkAuth();
  }, []);

  useEffect(() => {
    if (!isLoading) {
      const inTabsGroup = segments[0] === '(tabs)';
      if (inTabsGroup && !isAuthenticated) {
        router.replace('/');
      } else if (!inTabsGroup && isAuthenticated) {
        router.replace('/(tabs)');
      }
    }
  }, [isAuthenticated, isLoading]);

  // Show loading while checking auth
  if (isLoading) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <ActivityIndicator size="large" color="#3b82f6" />
      </View>
    );
  }

  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Slot /> {/* REQUIRED: This renders your routes */}
    </Stack>
  );
}
