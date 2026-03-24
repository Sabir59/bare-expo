import { SignInForm } from '@/features/auth/components/sign-in-form';
import MaxContainer from '@/components/shared/max-container';
import { KeyboardAvoidingView, Platform, ScrollView } from 'react-native';

export default function SignInScreen() {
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
                    <SignInForm />
                </ScrollView>
            </KeyboardAvoidingView>
        </MaxContainer>
    );
}