import { SignUpForm } from '@/features/auth/components/sign-up-form';
import MaxContainer from '@/components/shared/max-container';
import { KeyboardAvoidingView, Platform, ScrollView } from 'react-native';

export default function SignUpScreen() {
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
                    <SignUpForm />
                </ScrollView>
            </KeyboardAvoidingView>
        </MaxContainer>
    );
}