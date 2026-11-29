import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { RecipesProvider } from '@/context/RecipesContext';
import { useTheme } from '@/hooks/use-theme';

export default function RootLayout() {
  const theme = useTheme();
  return (
    <RecipesProvider>
      <StatusBar style="auto" />
      <Stack screenOptions={{ headerStyle: { backgroundColor: theme.background }, headerTintColor: theme.text, contentStyle: { backgroundColor: theme.background } }}>
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen name="recipe/[id]" options={{ title: 'Recipe' }} />
        <Stack.Screen name="recipe-form" options={{ title: 'Add / Edit Recipe', presentation: 'modal' }} />
      </Stack>
    </RecipesProvider>
  );
}
