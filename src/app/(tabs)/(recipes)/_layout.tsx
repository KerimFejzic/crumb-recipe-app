import { Link, Stack } from 'expo-router';
import { useHeaderOptions } from '@/hooks/use-header-options';
import { useTheme } from '@/hooks/use-theme';
export const unstable_settings = { initialRouteName: 'index' };
export default function RecipesStack() {
  const options = useHeaderOptions(); const t = useTheme();
  return <Stack screenOptions={options}>
    <Stack.Screen name="index" options={{ title: 'Crumb', headerRight: () => <Link href="/about" style={{ color: t.primary }}>About</Link> }} />
    <Stack.Screen name="recipe/[id]" options={{ title: '' }} />
  </Stack>;
}
