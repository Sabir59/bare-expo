import { Button } from '@/components/ui/button';
import {
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Text } from '@/components/ui/text';
import { useForgotPasswordForm } from '@/features/auth/hooks/use-forgoten-password';
import { Link } from 'expo-router';
import { Controller } from 'react-hook-form';
import { View } from 'react-native';

export function ForgotPasswordForm() {
  const { form, serverError, isLoading, handleSubmit } = useForgotPasswordForm();

  return (
    <View className="gap-6">
      <CardHeader>
          <CardTitle className="text-xl">Forgot password?</CardTitle>
          <CardDescription>
            Enter your email to reset your password
          </CardDescription>
        </CardHeader>
        <CardContent className="gap-6">
          <View className="gap-6">
            <Controller
              control={form.control}
              name="email"
              render={({ field, fieldState }) => (
                <View className="gap-1.5">
                  <Label htmlFor="email">Email</Label>
                  <Input
                    id="email"
                    placeholder="m@example.com"
                    keyboardType="email-address"
                    autoComplete="email"
                    autoCapitalize="none"
                    value={field.value}
                    onChangeText={field.onChange}
                    onBlur={field.onBlur}
                    returnKeyType="send"
                    onSubmitEditing={handleSubmit}
                  />
                  {fieldState.error ? (
                    <Text className="text-sm text-destructive">{fieldState.error.message}</Text>
                  ) : null}
                </View>
              )}
            />

            {serverError ? (
              <Text className="text-sm text-destructive text-center">{serverError}</Text>
            ) : null}

            <Button className="w-full" onPress={handleSubmit} disabled={isLoading}>
              <Text>{isLoading ? 'Sending...' : 'Reset your password'}</Text>
            </Button>
            <Button className="w-full" variant="secondary">
              <Link href="/sign-in" className='w-full text-center'>
                Back
              </Link>
            </Button>
          </View>
        </CardContent>
    </View>
  );
}
