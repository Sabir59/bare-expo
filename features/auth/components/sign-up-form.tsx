import { Button } from '@/components/ui/button';
import {
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Text } from '@/components/ui/text';
import { useSignUpForm } from '@/features/auth/hooks/use-sign-up-form';
import { Link } from 'expo-router';
import * as React from 'react';
import { Controller } from 'react-hook-form';
import { TextInput, View } from 'react-native';

export function SignUpForm() {
  const emailInputRef = React.useRef<TextInput>(null);
  const passwordInputRef = React.useRef<TextInput>(null);
  const confirmPasswordInputRef = React.useRef<TextInput>(null);

  const {
    form,
    showPassword,
    showConfirmPassword,
    setShowPassword,
    setShowConfirmPassword,
    serverError,
    isLoading,
    handleSubmit,
  } = useSignUpForm();

  function onContinueAsGuest() { }

  return (
    <View className="gap-6">
      <CardHeader>
        <CardTitle className="text-xl">Sign Up</CardTitle>
        <CardDescription>
          Start your day by reading the holy Quran verses.
        </CardDescription>
      </CardHeader>
      <CardContent className="gap-6">
        <View className="gap-6">
          <Controller
            control={form.control}
            name="fullName"
            render={({ field, fieldState }) => (
              <View className="gap-1.5">
                <Label htmlFor="fullName">Full name</Label>
                <Input
                  id="fullName"
                  placeholder="John Doe"
                  autoComplete="name"
                  autoCapitalize="words"
                  value={field.value}
                  onChangeText={field.onChange}
                  onBlur={field.onBlur}
                  onSubmitEditing={() => emailInputRef.current?.focus()}
                  returnKeyType="next"
                  submitBehavior="submit"
                />
                {fieldState.error ? (
                  <Text className="text-sm text-destructive">{fieldState.error.message}</Text>
                ) : null}
              </View>
            )}
          />

          <Controller
            control={form.control}
            name="email"
            render={({ field, fieldState }) => (
              <View className="gap-1.5">
                <Label htmlFor="email">Email</Label>
                <Input
                  ref={emailInputRef}
                  id="email"
                  placeholder="m@example.com"
                  keyboardType="email-address"
                  autoComplete="email"
                  autoCapitalize="none"
                  value={field.value}
                  onChangeText={field.onChange}
                  onBlur={field.onBlur}
                  onSubmitEditing={() => passwordInputRef.current?.focus()}
                  returnKeyType="next"
                  submitBehavior="submit"
                />
                {fieldState.error ? (
                  <Text className="text-sm text-destructive">{fieldState.error.message}</Text>
                ) : null}
              </View>
            )}
          />

          <Controller
            control={form.control}
            name="password"
            render={({ field, fieldState }) => (
              <View className="gap-1.5">
                <View className="flex-row items-center">
                  <Label htmlFor="password">Password</Label>
                </View>
                <Input
                  ref={passwordInputRef}
                  id="password"
                  autoComplete="new-password"
                  secureTextEntry={!showPassword}
                  value={field.value}
                  onChangeText={field.onChange}
                  onBlur={field.onBlur}
                  returnKeyType="next"
                  onSubmitEditing={() => confirmPasswordInputRef.current?.focus()}
                />
                {fieldState.error ? (
                  <Text className="text-sm text-destructive">{fieldState.error.message}</Text>
                ) : null}
              </View>
            )}
          />

          <Controller
            control={form.control}
            name="confirmPassword"
            render={({ field, fieldState }) => (
              <View className="gap-1.5">
                <View className="flex-row items-center">
                  <Label htmlFor="confirmPassword">Confirm password</Label>
                </View>
                <Input
                  ref={confirmPasswordInputRef}
                  id="confirmPassword"
                  autoComplete="new-password"
                  secureTextEntry={!showConfirmPassword}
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
            <Text>{isLoading ? 'Creating account...' : 'Continue'}</Text>
          </Button>
          <Button className="w-full" variant="secondary" onPress={onContinueAsGuest}>
            <Text>Continue as guest</Text>
          </Button>
        </View>
        <View className='flex justify-center items-center flex-row gap-2'>
          <Text className="text-center text-sm">
            Already have an account?
          </Text>

          <Link href="/sign-in">
            <Text className="text-sm underline underline-offset-4">Sign in</Text>
          </Link>
        </View>
      </CardContent>
    </View>
  );
}
