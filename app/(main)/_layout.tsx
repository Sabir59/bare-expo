import { Ionicons } from '@expo/vector-icons';
import { Tabs } from 'expo-router';
import React from 'react';
import { useColorScheme } from 'nativewind';
import { Platform } from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';

import { Redirect } from 'expo-router';

import { DrawerComponent } from '@/components/shared/drawer';
import { HeaderMain } from '@/components/shared/header-main';
import MaxContainer from '@/components/shared/max-container';
import { useAuth } from '@/context/AuthContext';
import { DrawerProvider } from '@/context/DrawerContext';

const TEAL = '#12C4BE';
const INACTIVE = '#9CA3AF';

type IoniconName = React.ComponentProps<typeof Ionicons>['name'];

function TabIcon({ name, focused }: { name: IoniconName; focused: boolean }) {
  return <Ionicons name={name} size={24} color={focused ? TEAL : INACTIVE} />;
}


export default function MainLayout() {
  const { status } = useAuth();
  const { colorScheme } = useColorScheme();
  const insets = useSafeAreaInsets();
  const isDark = colorScheme === 'dark';

  if (status === 'initializing') return null;
  if (status === 'unauthenticated') return <Redirect href="/(auth)/sign-in" />;

  const tabBarBg = isDark ? '#0a0a0f' : 'white';
  const tabBarBorder = isDark ? '#252628' : '#F3F4F6';
  const androidBottom = insets.bottom + 10;

  return (
    <DrawerProvider>
      <SafeAreaView edges={['top', 'left', 'right']} className="flex-1">
        <MaxContainer classNames="py-0">
          <HeaderMain />
        </MaxContainer>

        <Tabs
          screenOptions={{
            headerShown: false,
            tabBarActiveTintColor: TEAL,
            tabBarInactiveTintColor: INACTIVE,
            tabBarStyle: {
              backgroundColor: tabBarBg,
              borderTopWidth: 1,
              borderTopColor: tabBarBorder,
              height: Platform.OS === 'ios' ? 88 : 56 + insets.bottom,
              paddingBottom: Platform.OS === 'ios' ? 28 : androidBottom,
              paddingTop: 8,
              elevation: 8,
              shadowColor: '#000',
              shadowOffset: { width: 0, height: -2 },
              shadowOpacity: 0.06,
              shadowRadius: 8,
            },
            tabBarLabelStyle: {
              fontSize: 11,
              fontWeight: '600',
              marginTop: 2,
            },
          }}
        >
          <Tabs.Screen
            name="home"
            options={{
              title: 'Home',
              tabBarIcon: ({ focused }) => (
                <TabIcon name={focused ? 'home' : 'home-outline'} focused={focused} />
              ),
            }}
          />
          <Tabs.Screen
            name="bookmarks"
            options={{
              title: 'Bookmarks',
              tabBarIcon: ({ focused }) => (
                <TabIcon name={focused ? 'bookmark' : 'bookmark-outline'} focused={focused} />
              ),
            }}
          />
          <Tabs.Screen
            name="quran"
            options={{
              title: 'Progress',
              tabBarIcon: ({ focused }) => (
                <TabIcon name={focused ? 'trending-up' : 'trending-up-outline'} focused={focused} />
              ),
            }}
          />
          <Tabs.Screen
            name="profile"
            options={{
              title: 'Profile',
              tabBarIcon: ({ focused }) => (
                <TabIcon name={focused ? 'person' : 'person-outline'} focused={focused} />
              ),
            }}
          />

          <Tabs.Screen name="explore" options={{ href: null }} />
          <Tabs.Screen name="surah" options={{ href: null }} />
        </Tabs>

        {/* Drawer overlays everything inside SafeAreaView */}
        <DrawerComponent />
      </SafeAreaView>
    </DrawerProvider>
  );
}
