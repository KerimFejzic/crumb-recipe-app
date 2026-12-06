/*
Crumb navigator tree (Labs 7-8)
Root Stack
  (tabs) - NativeTabs
    (recipes) - Stack: / (recipe list), /recipe/[id] (details)
    saved - Stack: /saved (favorites)
  /new-recipe - modal to create
  /edit-recipe/[id] - modal to edit
  /about - about screen
  /+not-found - unmatched routes
*/
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { RecipesProvider } from '@/context/RecipesContext';
import { useHeaderOptions } from '@/hooks/use-header-options';
export const unstable_settings = { initialRouteName: '(tabs)' };
export default function RootLayout() {
  const options = useHeaderOptions();
  return <RecipesProvider><StatusBar style="auto" /><Stack screenOptions={options}>
    <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
    <Stack.Screen name="new-recipe" options={{ title: 'Add Recipe', presentation: 'modal' }} />
    <Stack.Screen name="edit-recipe/[id]" options={{ title: 'Edit Recipe', presentation: 'modal' }} />
    <Stack.Screen name="about" options={{ title: 'About Crumb' }} />
    <Stack.Screen name="+not-found" options={{ title: 'Not found' }} />
  </Stack></RecipesProvider>;
}
