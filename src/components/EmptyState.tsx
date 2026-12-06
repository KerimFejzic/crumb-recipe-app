import { StyleSheet, Text, View } from 'react-native';
import { Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';
export default function EmptyState({ title, message }: { title: string; message: string }) {
  const theme = useTheme();
  return <View style={styles.box}><Text style={[styles.title, { color: theme.text }]}>{title}</Text><Text style={{ color: theme.muted, textAlign: 'center' }}>{message}</Text></View>;
}
const styles = StyleSheet.create({ box: { flexGrow: 1, alignItems: 'center', justifyContent: 'center', padding: Spacing.xl, gap: Spacing.xs }, title: { fontWeight: '700', fontSize: 20 } });
