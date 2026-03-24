import { Redirect } from 'expo-router';
import { ActivityIndicator, View } from 'react-native';

import { useAuth } from '@/context/AuthContext';

export default function Index() {
  const { status } = useAuth();

  if (status === 'initializing') {
    return (
      <View className="flex-1 items-center justify-center bg-background">
        <ActivityIndicator />
      </View>
    );
  }

  if (status === 'authenticated' || status === 'guest') {
    return <Redirect href="/(main)/home" />;
  }

  return <Redirect href="/(auth)/sign-in" />;
}
