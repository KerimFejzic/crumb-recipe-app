import { Pressable, Text } from 'react-native';
import { Radius, Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';
export default function FilterChip({ selected, label, onPress }: { selected: boolean; label: string; onPress: () => void }) {
  const theme = useTheme();
  return <Pressable accessibilityRole="button" accessibilityState={{ selected }} onPress={onPress}
    style={{ backgroundColor: selected ? theme.primary : theme.card, borderColor: theme.border, borderWidth: 1, paddingVertical: Spacing.sm, paddingHorizontal: Spacing.md, borderRadius: Radius.pill }}>
    <Text style={{ color: selected ? theme.onPrimary : theme.text, fontWeight: '600' }}>{label}</Text>
  </Pressable>;
}
