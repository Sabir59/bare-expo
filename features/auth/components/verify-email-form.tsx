import { Button } from '@/components/ui/button';
import { Text } from '@/components/ui/text';
import { cn } from '@/lib/utils';
import { useVerifyEmailForm } from '../hooks/use-verify-email-form';
import { router } from 'expo-router';
import { useRef } from 'react';
import { Controller } from 'react-hook-form';
import { Pressable, TextInput, View } from 'react-native';

const OTP_LENGTH = 6;

export function VerifyEmailForm({ email }: { email: string }) {
  const {
    form,
    serverError,
    isResending,
    countdown,
    canResend,
    isLoading,
    handleSubmit,
    handleResend,
  } = useVerifyEmailForm(email);
  const inputRef = useRef<TextInput>(null);

  return (
    <View className="w-full gap-6">
      <Text variant="muted" className="leading-5">
        Enter the verification code sent to{' '}
        <Text className="text-primary font-medium">{email}</Text>
      </Text>

      <Controller
        control={form.control}
        name="code"
        render={({ field, fieldState }) => {
          const digits = Array.from({ length: OTP_LENGTH }, (_, i) => field.value[i] ?? '');
          return (
            <View className="gap-2">
              <Text className="text-sm font-semibold text-foreground">Verification code</Text>

              <Pressable onPress={() => inputRef.current?.focus()} className="w-full flex-row justify-between gap-2">
                {digits.map((digit, i) => {
                  const isFocused = i === field.value.length && i < OTP_LENGTH;
                  return (
                    <View
                      key={i}
                      className={cn(
                        'flex-1 h-14 rounded-xl border items-center justify-center',
                        digit || isFocused ? 'border-primary border-2' : 'border-border bg-background',
                      )}
                    >
                      <Text className="text-xl font-semibold text-foreground">{digit}</Text>
                    </View>
                  );
                })}
              </Pressable>

              <TextInput
                ref={inputRef}
                value={field.value}
                onChangeText={v => field.onChange(v.replace(/\D/g, '').slice(0, OTP_LENGTH))}
                onBlur={field.onBlur}
                keyboardType="number-pad"
                maxLength={OTP_LENGTH}
                style={{ position: 'absolute', width: 1, height: 1, opacity: 0 }}
                autoFocus
                caretHidden
                accessible={false}
                importantForAccessibility="no"
              />

              {fieldState.error ? (
                <Text variant="small" className="text-destructive">{fieldState.error.message}</Text>
              ) : null}
            </View>
          );
        }}
      />

      <View className="flex-row items-center justify-center gap-1">
        <Text variant="muted">{"Didn't receive the code? "}</Text>
        {canResend ? (
          <Pressable onPress={handleResend} disabled={isResending} accessibilityRole="button">
            <Text className="text-sm font-semibold text-primary">
              {isResending ? 'Sending...' : 'Resend'}
            </Text>
          </Pressable>
        ) : (
          <Text variant="muted" className="text-sm">
            {'Resend '}
            <Text className="text-sm font-semibold text-primary">({countdown})</Text>
          </Text>
        )}
      </View>

      {serverError ? (
        <Text variant="small" className="text-destructive text-center">{serverError}</Text>
      ) : null}

      <Button
        className="w-full"
        onPress={handleSubmit}
        disabled={isLoading || form.watch('code').length < OTP_LENGTH}
      >
        <Text>{isLoading ? 'Verifying...' : 'Continue'}</Text>
      </Button>

      <Button variant="secondary" className="w-full" onPress={() => router.back()}>
        <Text>Cancel</Text>
      </Button>
    </View>
  );
}
