import { Button } from '@/components/ui/button';
import { Text } from '@/components/ui/text';
import { ActivityIndicator } from 'react-native';

interface AuthSubmitButtonProps {
  label: string;
  onPress: () => void;
  isLoading?: boolean;
  disabled?: boolean;
}

export function AuthSubmitButton({ label, onPress, isLoading = false, disabled = false }: AuthSubmitButtonProps) {
  return (
    <Button className="w-full" onPress={onPress} disabled={disabled || isLoading}>
      {isLoading
        ? <ActivityIndicator className="text-primary-foreground" />
        : <Text>{label}</Text>
      }
    </Button>
  );
}
