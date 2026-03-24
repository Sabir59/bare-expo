import { useState } from 'react';
import { router } from 'expo-router';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useSignUp } from '@/hooks/api/auth/useSignUp';
import { SignUpFormValues, signUpSchema } from '../schemas/auth.schema';

export function useSignUpForm() {
  const signUpMutation = useSignUp();
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);

  const form = useForm<SignUpFormValues>({
    resolver: zodResolver(signUpSchema),
    defaultValues: { fullName: '', email: '', password: '', confirmPassword: '' },
    mode: 'onTouched',
  });

  const handleSubmit = form.handleSubmit(async (values) => {
    setServerError(null);
    try {
      const { email } = await signUpMutation.mutateAsync({
        name: values.fullName.trim(),
        email: values.email.trim().toLowerCase(),
        password: values.password,
      });
    //   router.push({ pathname: '/(auth)/verify-email', params: { email } });
    } catch (err) {
      setServerError(err instanceof Error ? err.message : 'Registration failed. Please try again.');
    }
  });

  return {
    form,
    showPassword,
    showConfirmPassword,
    setShowPassword,
    setShowConfirmPassword,
    serverError,
    isLoading: signUpMutation.isPending,
    handleSubmit,
  };
}
