import { Ionicons } from '@expo/vector-icons';
import { usePathname, useRouter } from 'expo-router';
import React, { useEffect, useRef } from 'react';
import { Animated, Dimensions, Pressable, ScrollView, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { Text } from '@/components/ui/text';
import { useAuth } from '@/context/AuthContext';
import { useDrawer } from '@/context/DrawerContext';
import { useColorScheme } from '@/lib/useColorScheme';

const DRAWER_WIDTH = Dimensions.get('window').width * 0.78;

type IoniconName = React.ComponentProps<typeof Ionicons>['name'];

const NAV_ITEMS: { label: string; icon: IoniconName; activeIcon: IoniconName; segment: string }[] = [
  { label: 'Home',      icon: 'home-outline',       activeIcon: 'home',        segment: 'home'      },
  { label: 'Bookmarks', icon: 'bookmark-outline',    activeIcon: 'bookmark',    segment: 'bookmarks' },
  { label: 'Progress',  icon: 'trending-up-outline', activeIcon: 'trending-up', segment: 'quran'     },
  { label: 'Profile',   icon: 'person-outline',      activeIcon: 'person',      segment: 'profile'   },
];

function getInitials(name: string) {
  return name.split(' ').map(n => n[0]).slice(0, 2).join('').toUpperCase();
}

export function DrawerComponent() {
  const { isOpen, close } = useDrawer();
  const { user, isGuest, logout } = useAuth();
  const { colorScheme, toggleColorScheme, isDarkColorScheme } = useColorScheme();
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const pathname = usePathname();

  const iconColor = colorScheme === 'dark' ? '#fafafa' : '#0a0a0a';

  const translateX = useRef(new Animated.Value(-DRAWER_WIDTH)).current;
  const backdropOpacity = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (isOpen) {
      Animated.parallel([
        Animated.timing(translateX, { toValue: 0, duration: 280, useNativeDriver: true }),
        Animated.timing(backdropOpacity, { toValue: 1, duration: 280, useNativeDriver: true }),
      ]).start();
    } else {
      Animated.parallel([
        Animated.timing(translateX, { toValue: -DRAWER_WIDTH, duration: 240, useNativeDriver: true }),
        Animated.timing(backdropOpacity, { toValue: 0, duration: 240, useNativeDriver: true }),
      ]).start();
    }
  }, [isOpen]);

  const displayName = isGuest ? 'Guest User' : (user?.name ?? '');
  const initials    = isGuest ? 'G'          : getInitials(user?.name ?? '?');
  const email       = isGuest ? 'Browsing as guest' : (user?.email ?? '');
  const role        = isGuest ? 'Guest' : 'Member';

  const handleNav = (segment: string) => {
    close();
    router.push(`/(main)/${segment}` as any);
  };

  const handleLogout = async () => {
    close();
    await logout();
  };

  return (
    <View
      pointerEvents={isOpen ? 'auto' : 'none'}
      style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, zIndex: 50 }}
    >
      {/* Backdrop */}
      <Animated.View
        style={{
          position: 'absolute',
          top: 0, left: 0, right: 0, bottom: 0,
          backgroundColor: 'rgba(0,0,0,0.45)',
          opacity: backdropOpacity,
        }}
      >
        <Pressable style={{ flex: 1 }} onPress={close} />
      </Animated.View>

      {/* Slide-in panel */}
      <Animated.View
        className="bg-card"
        style={{
          position: 'absolute',
          top: 0, left: 0, bottom: 0,
          width: DRAWER_WIDTH,
          transform: [{ translateX }],
          shadowColor: '#000',
          shadowOffset: { width: 4, height: 0 },
          shadowOpacity: 0.12,
          shadowRadius: 12,
          elevation: 8,
        }}
      >
        <ScrollView
          className="flex-1"
          contentContainerStyle={{ flexGrow: 1, paddingBottom: insets.bottom + 16 }}
          style={{ paddingTop: insets.top }}
        >
          {/* ── User Profile Section ── */}
          <View className="px-5 pb-5 mb-2">
            {/* Theme toggle — top right */}
            <View className="flex-row justify-end mb-3">
              <Pressable
                onPress={toggleColorScheme}
                className="w-9 h-9 rounded-full bg-secondary items-center justify-center"
              >
                <Ionicons
                  name={isDarkColorScheme ? 'sunny-outline' : 'moon-outline'}
                  size={18}
                  color={iconColor}
                />
              </Pressable>
            </View>

            {/* Avatar + name + role */}
            <View className="flex-row items-center mb-3">
              <View className="w-12 h-12 rounded-full bg-primary items-center justify-center mr-4">
                <Text className="text-base font-bold text-primary-foreground">{initials}</Text>
              </View>
              <View className="flex-1">
                <Text className="text-lg font-bold text-foreground">{displayName}</Text>
                <Text className="text-sm text-muted-foreground">{role}</Text>
              </View>
            </View>

            <Text className="text-sm text-muted-foreground">{email}</Text>
          </View>

          <Separator />

          {/* ── Nav Items ── */}
          <View className="flex-1 px-3 pt-3 gap-1">
            {NAV_ITEMS.map(item => {
              const isActive = pathname.includes(item.segment);
              return (
                <Pressable
                  key={item.segment}
                  onPress={() => handleNav(item.segment)}
                  className={`flex-row items-center px-4 py-3 mb-1 rounded-lg ${isActive ? 'bg-primary/10' : ''}`}
                  style={{
                    borderLeftWidth: 4,
                    borderLeftColor: isActive ? '#12C4BE' : 'transparent',
                  }}
                >
                  <View className="mr-3">
                    <Ionicons
                      name={isActive ? item.activeIcon : item.icon}
                      size={20}
                      color={isActive ? iconColor : '#666'}
                    />
                  </View>
                  <Text className={`text-base font-medium ${isActive ? 'text-foreground' : 'text-muted-foreground'}`}>
                    {item.label}
                  </Text>
                </Pressable>
              );
            })}
          </View>

          {/* ── Logout ── */}
          <View className="px-5 mt-4">
            <Button onPress={handleLogout} className="flex-row gap-2">
              <Ionicons name="log-out-outline" size={20} color={isDarkColorScheme ? '#0a0a0a' : '#fafafa'} />
              <Text className="font-medium text-primary-foreground">Logout</Text>
            </Button>
          </View>
        </ScrollView>
      </Animated.View>
    </View>
  );
}
