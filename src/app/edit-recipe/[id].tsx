import { Alert, Pressable, Text, View } from 'react-native';
import { Stack, useLocalSearchParams, useRouter } from 'expo-router';
import RecipeForm from '@/components/RecipeForm';
import { useRecipes } from '@/context/RecipesContext';
import { recipeFromForm, toFormValues } from '@/utils/validate-recipe';
import type { RecipeFormValues } from '@/utils/validate-recipe';
import { useTheme } from '@/hooks/use-theme';
export default function EditRecipe() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter(); const t = useTheme(); const { recipes, updateRecipe } = useRecipes();
  const recipe = recipes.find((r) => r.id === id);
  if (!recipe) return <View style={{ flex: 1, padding: 24, backgroundColor: t.background }}><Text style={{ color: t.text }}>Recipe not found.</Text></View>;
  async function save(v: RecipeFormValues) {
    try { await updateRecipe(id, recipeFromForm(v, recipe!.isFavorite)); router.back(); }
    catch { Alert.alert('Save failed', 'Please try again.'); throw new Error('Save failed'); }
  }
  return <><Stack.Screen options={{ title: 'Edit Recipe', headerLeft: () => <Pressable onPress={() => router.canGoBack() ? router.back() : router.replace('/')}><Text style={{ color: t.primary }}>Cancel</Text></Pressable> }} />
    <RecipeForm key={id} initialValues={toFormValues(recipe)} submitLabel="Save Changes" onSubmit={save} />
  </>;
}
