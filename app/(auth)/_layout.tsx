import { ThemeSwitcher } from '@/components/shared/theme-switcher';
import { Redirect, Stack } from 'expo-router';
import React from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';

import { useAuth } from '@/context/AuthContext';

const AuthLayout = () => {
    const { status } = useAuth();

    if (status === 'authenticated' || status === 'guest') {
        return <Redirect href="/(main)/home" />;
    }

    return (
        <SafeAreaView edges={['top', 'left', 'right']} className="flex-1 bg-card">
            <ThemeSwitcher />
            <Stack
                screenOptions={{
                    headerShown: false,
                }}
            >
                <Stack.Screen name="sign-in" options={{ title: 'Sign In' }} />
                <Stack.Screen name="sign-up" options={{ title: 'Sign Up' }} />
                <Stack.Screen name="forgot-password" options={{ title: 'Forgot Password' }} />
            </Stack>
        </SafeAreaView>
    );
};

export default AuthLayout;