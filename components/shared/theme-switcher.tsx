import { useColorScheme } from '@/lib/useColorScheme';
import AntDesign from '@expo/vector-icons/AntDesign';
import React from 'react';
import { TouchableOpacity, View } from 'react-native';

interface ThemeSwitcherProps {
    className?: string;
}

export function ThemeSwitcher({ className = '' }: ThemeSwitcherProps) {
    const { colorScheme, toggleColorScheme, isDarkColorScheme } = useColorScheme();

    return (
        <View className='px-4 flex flex-row justify-end'>
            <TouchableOpacity
                onPress={toggleColorScheme}
                className={` rounded-full bg-gray-100 dark:bg-gray-800 w-8 h-8 items-center justify-center ${className}`}
                activeOpacity={0.7}
            >
                {isDarkColorScheme ? (
                    <AntDesign name="sun" size={24} color="#FFD166" />
                ) : (
                    <AntDesign name="moon" size={24} color="text-forground" />
                )}
            </TouchableOpacity>
        </View>
    );
}
