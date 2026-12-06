import { Alert, Pressable, Text } from 'react-native';
import { Stack, useRouter } from 'expo-router';
import RecipeForm from '@/components/RecipeForm';
import { useRecipes } from '@/context/RecipesContext';
import { recipeFromForm } from '@/utils/validate-recipe';
import type { RecipeFormValues } from '@/utils/validate-recipe';
export default function NewRecipe() {
  const router = useRouter(); const { addRecipe } = useRecipes();
  async function save(v: RecipeFormValues) {
    try { await addRecipe(recipeFromForm(v)); router.dismissTo('/'); }
    catch { Alert.alert('Save failed', 'Please try again.'); throw new Error('Save failed'); }
  }
  const close = () => router.canGoBack() ? router.back() : router.replace('/');
  return <><Stack.Screen options={{ title: 'Add Recipe', headerLeft: () => <Pressable onPress={close} accessibilityRole='button'><Text style={{ color: '#365C48' }}>Cancel</Text></Pressable> }} /><RecipeForm submitLabel="Create Recipe" onSubmit={save} /></>;
}
