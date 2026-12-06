import type { Ref } from 'react';
import { Text, TextInput, View } from 'react-native';
import type { TextInputProps } from 'react-native';
import { Radius, Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';
type Props = TextInputProps & { label: string; error?: string; ref?: Ref<TextInput> };
export default function FormField({ label, error, ref, style, ...inputProps }: Props) {
  const t = useTheme();
  return <View style={{ gap: Spacing.xs }}><Text style={{ color: t.text, fontWeight: '600' }}>{label}</Text>
    <TextInput {...inputProps} ref={ref} accessibilityLabel={label} placeholderTextColor={t.muted}
      style={[{ minHeight: 48, padding: 12, borderRadius: Radius.md, borderWidth: 1, borderColor: error ? t.danger : t.border,
        backgroundColor: t.card, color: t.text, fontSize: 16, textAlignVertical: inputProps.multiline ? 'top' : 'center' }, style]} />
    {error ? <Text accessibilityRole="alert" style={{ color: t.danger }}>{error}</Text> : null}
  </View>;
}
