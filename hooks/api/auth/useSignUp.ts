import { useMutation } from '@tanstack/react-query';
import { signUp } from '@/api/auth';
import { SignUpPayload } from '@/features/auth/types';

export function useSignUp() {
  return useMutation({
    mutationFn: (payload: SignUpPayload) => signUp(payload),
  });
}
