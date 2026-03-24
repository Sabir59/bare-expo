import { Ionicons } from '@expo/vector-icons';
import { Platform, Pressable, View } from 'react-native';

import { Text } from '@/components/ui/text';
import { useAuth } from '@/context/AuthContext';
import { useDrawer } from '@/context/DrawerContext';
import { useColorScheme } from '@/lib/useColorScheme';

function getGreeting() {
  const hour = new Date().getHours();
  if (hour < 12) return 'Good morning';
  if (hour < 17) return 'Good afternoon';
  return 'Good evening';
}

function getInitials(name: string) {
  return name
    .split(' ')
    .map(n => n[0])
    .slice(0, 2)
    .join('')
    .toUpperCase();
}

export const HeaderMain = () => {
  const { user, isGuest } = useAuth();
  const { open } = useDrawer();
  const { colorScheme, toggleColorScheme, isDarkColorScheme } = useColorScheme();
  const iconColor = colorScheme === 'dark' ? '#fafafa' : '#0a0a0a';

  const displayName = isGuest ? 'Guest' : (user?.name ?? '');
  const initials = isGuest ? 'G' : getInitials(user?.name ?? '?');

  return (
    <View
      className="flex-row items-center justify-between rounded-xl py-3 px-4 bg-card border-b border-border"
      style={Platform.OS === 'android' ? { elevation: 2 } : { shadowColor: '#000', shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.06, shadowRadius: 4 }}
    >
      {/* Left — hamburger + greeting */}
      <View className="flex-row items-center gap-3">
    
        <View>
          <Text className="text-sm text-muted-foreground">{getGreeting()},</Text>
          <Text className="text-xl font-semibold text-foreground">{displayName}</Text>
        </View>
      </View>

      {/* Right — notification bell + avatar */}
      <View className="flex-row items-center gap-3">
        <Pressable className="w-10 h-10 rounded-full bg-secondary items-center justify-center">
          <Ionicons name="notifications-outline" size={20} color={iconColor} />
        </Pressable>

           <Pressable className="w-10 h-10 rounded-full bg-secondary items-center justify-center" onPress={open}>
          <Ionicons name="menu-outline" size={22} color={iconColor} />
        </Pressable>
      </View>
    </View>
  );
};
