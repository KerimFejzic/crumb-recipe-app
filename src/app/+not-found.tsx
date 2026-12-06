import { Link } from 'expo-router';
import { Text, View } from 'react-native';
import { useTheme } from '@/hooks/use-theme';
export default function NotFound() { const t = useTheme(); return <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', gap: 12, backgroundColor: t.background }}>
  <Text style={{ color: t.text, fontSize: 22 }}>Page not found</Text>
  <Link href="/" replace style={{ color: t.primary }}>Go back to recipes</Link>
</View>; }
