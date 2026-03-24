import React from 'react';
import { View } from 'react-native';

const MaxContainer = ({
    children,
    classNames = ''
}: {
    children: React.ReactNode;
    classNames?: string;
}) => {
    return (
        // <SafeAreaView edges={['top', 'left', 'right']} className="flex-1">
        <View className={`w-full mx-auto px-5 py-5 sm:max-w-[540px] md:max-w-[720px] lg:max-w-[960px] xl:max-w-[1200px] 2xl:max-w-[1400px] ${classNames}`}>
            {children}
        </View>
        // </SafeAreaView>
    )
}

export default MaxContainer