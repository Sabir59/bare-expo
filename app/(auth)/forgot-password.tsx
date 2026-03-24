import { ForgotPasswordForm } from '@/features/auth/components/forgot-password-form';
import MaxContainer from '@/components/shared/max-container';
import { KeyboardAvoidingView, Platform, ScrollView } from 'react-native';

export default function ForgotPasswordScreen() {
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
                    <ForgotPasswordForm />
                </ScrollView>
            </KeyboardAvoidingView>
        </MaxContainer>
    );
}