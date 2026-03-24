import { useMutation } from '@tanstack/react-query';
import { forgotPassword } from '@/api/auth';
import { ForgotPasswordPayload } from '@/features/auth/types';

export function useForgotPassword() {
  return useMutation({
    mutationFn: (payload: ForgotPasswordPayload) => forgotPassword(payload),
  });
}
