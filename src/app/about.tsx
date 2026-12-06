import { Text, View } from 'react-native';
import { useTheme } from '@/hooks/use-theme';
export default function About() { const t = useTheme(); return <View style={{ flex: 1, padding: 24, backgroundColor: t.background, gap: 12 }}>
  <Text style={{ color: t.text, fontSize: 25, fontWeight: '700' }}>About Crumb</Text>
  <Text style={{ color: t.text, lineHeight: 25 }}>Crumb is a personal recipe book to organize dishes, ingredients and instructions. Create, edit, search and save your favorite recipes.</Text>
  <Text style={{ color: t.muted }}>Created for the IT 3003 Cross-Platform Development semester project.</Text>
</View>; }
