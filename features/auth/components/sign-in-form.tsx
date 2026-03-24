import { Button } from '@/components/ui/button';
import {
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Separator } from '@/components/ui/separator';
import { Text } from '@/components/ui/text';
import { useSignInForm } from '@/features/auth/hooks/use-sign-in-form';
import { Link } from 'expo-router';
import * as React from 'react';
import { Controller } from 'react-hook-form';
import { TextInput, View } from 'react-native';

export function SignInForm() {
  const passwordInputRef = React.useRef<TextInput>(null);

  const { form, showPassword, serverError, isLoading, handleSubmit, handleGuestLogin } = useSignInForm();

  return (
    <View className="gap-6">
      <CardHeader>
        <CardTitle className="text-xl">Sign in to your app</CardTitle>
        <CardDescription>
          Welcome back! Please sign in to continue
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
                <View className="flex-row justify-between gap-2 items-center">
                  <Label htmlFor="password">Password</Label>
                  <Link href="/forgot-password">
                    <Text className="font-normal leading-4">Forgot your password?</Text>
                  </Link>
                </View>
                <Input
                  ref={passwordInputRef}
                  id="password"
                  autoComplete="current-password"
                  secureTextEntry={!showPassword}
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
            <Text>{isLoading ? 'Signing in...' : 'Continue'}</Text>
          </Button>
          <View className="flex-row justify-between gap-2 items-center">
            <Separator className="flex-1" />
            <Text className="text-muted-foreground px-4 text-sm">or</Text>
            <Separator className="flex-1" />
          </View>
          <Button className="w-full" variant="secondary" onPress={handleGuestLogin}>
            <Text>Continue as guest</Text>
          </Button>
        </View>

        <View className='flex justify-center items-center flex-row gap-2'>
          <Text className="text-center text-sm">
            Don{"'"}t have an account?
          </Text>

          <Link href="/sign-up">
            <Text className="text-sm underline underline-offset-4">Sign up</Text>
          </Link>
        </View>
      </CardContent>
    </View>
  );
}
