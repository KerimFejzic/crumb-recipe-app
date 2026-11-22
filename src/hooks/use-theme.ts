import { useColorScheme } from 'react-native';
import { Colors } from '@/constants/theme';

// Lab 5, Task 2: follow the phone's appearance setting.
export function useTheme() {
  const scheme = useColorScheme();
  return Colors[scheme === 'dark' ? 'dark' : 'light'];
}
