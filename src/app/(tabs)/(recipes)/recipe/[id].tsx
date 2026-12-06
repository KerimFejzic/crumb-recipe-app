import { Alert, Pressable, Text, View } from 'react-native';
import { Link, Stack, useLocalSearchParams, useRouter } from 'expo-router';
import RecipeDetails from '@/components/RecipeDetails';
import { Spacing } from '@/constants/theme';
import { useRecipes } from '@/context/RecipesContext';
import { useTheme } from '@/hooks/use-theme';
export default function RecipeScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter(); const { recipes, removeRecipe, toggleFavorite } = useRecipes();
  const t = useTheme(); const recipe = recipes.find((r) => r.id === id);
  const back = () => router.canGoBack() ? router.back() : router.replace('/');
  if (!recipe) return <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', gap: 20, backgroundColor: t.background }}>
    <Text style={{ color: t.text, fontSize: 19 }}>Recipe not found</Text><Pressable onPress={() => router.replace('/')}><Text style={{ color: t.primary }}>Back to recipes</Text></Pressable>
  </View>;
  const confirmDelete = () => Alert.alert('Delete recipe?', `Remove "${recipe.name}"?`, [
    { text: 'Cancel', style: 'cancel' }, { text: 'Delete', style: 'destructive', onPress: () => { removeRecipe(recipe.id); router.replace('/'); } },
  ]);
  return <View style={{ flex: 1, backgroundColor: t.background }}>
    <Stack.Screen options={{ title: recipe.name }} />
    <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: Spacing.sm, padding: Spacing.md }}>
      <Action text={recipe.isFavorite ? '♥ Saved' : '♡ Save'} onPress={() => toggleFavorite(recipe.id)} />
      <Link href={{ pathname: '/edit-recipe/[id]', params: { id: recipe.id } }} asChild><Pressable style={{ padding: 10, backgroundColor: t.card, borderRadius: 8 }}><Text style={{ color: t.text }}>Edit</Text></Pressable></Link>
      <Action text="Delete" onPress={confirmDelete} />
    </View>
    <RecipeDetails recipe={recipe} onBack={back} />
  </View>;
}
function Action({ text, onPress }: { text: string; onPress: () => void }) {
  const t = useTheme(); return <Pressable onPress={onPress} accessibilityRole="button" style={{ padding: 10, backgroundColor: t.card, borderRadius: 8, borderWidth: 1, borderColor: t.border }}><Text style={{ color: t.text }}>{text}</Text></Pressable>;
}
