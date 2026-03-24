import MaxContainer from '@/components/shared/max-container';
import { VerifyEmailForm } from '@/features/auth/components/verify-email-form';
import { useLocalSearchParams } from 'expo-router';
import { KeyboardAvoidingView, Platform, ScrollView } from 'react-native';

export default function VerifyEmailScreen() {
    const { email } = useLocalSearchParams<{ email: string }>();

    return (
        <MaxContainer classNames='h-full bg-card'>
            <KeyboardAvoidingView
                className="flex-1"
                behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
            >
                <ScrollView
                    contentContainerClassName='flex-grow justify-center items-center'
                    keyboardShouldPersistTaps="handled"
                    keyboardDismissMode="interactive">
                    <VerifyEmailForm email={email ?? ''} />
                </ScrollView>
            </KeyboardAvoidingView>
        </MaxContainer>
    );
}