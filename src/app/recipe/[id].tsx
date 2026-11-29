import { Alert, Pressable, Text, View } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import RecipeDetails from '@/components/RecipeDetails';
import { Spacing } from '@/constants/theme';
import { useRecipes } from '@/context/RecipesContext';
import { useTheme } from '@/hooks/use-theme';

export default function RecipeScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const { recipes, removeRecipe, toggleFavorite } = useRecipes();
  const theme = useTheme();
  const recipe = recipes.find((r) => r.id === id);
  if (!recipe) return <View style={{ padding: 24 }}><Text style={{ color: theme.text }}>Recipe not found.</Text></View>;
  const confirmDelete = () => Alert.alert('Delete recipe?', `Delete ${recipe.name}?`, [
    { text: 'Cancel', style: 'cancel' },
    { text: 'Delete', style: 'destructive', onPress: () => { removeRecipe(recipe.id); router.replace('/'); } },
  ]);
  return <View style={{ flex: 1, backgroundColor: theme.background }}>
    <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: Spacing.sm, padding: Spacing.md }}>
      <Action label={recipe.isFavorite ? '♥ Saved' : '♡ Save'} onPress={() => toggleFavorite(recipe.id)} />
      <Action label="Edit" onPress={() => router.push({ pathname: '/recipe-form', params: { id: recipe.id } })} />
      <Action label="Delete" onPress={confirmDelete} />
    </View>
    <RecipeDetails recipe={recipe} />
  </View>;
}
function Action({ label, onPress }: { label: string; onPress: () => void }) {
  const theme = useTheme();
  return <Pressable accessibilityRole="button" onPress={onPress}
    style={{ paddingHorizontal: 15, paddingVertical: 11, borderRadius: 9, borderColor: theme.border, borderWidth: 1, backgroundColor: theme.card }}>
    <Text style={{ color: theme.text, fontWeight: '600' }}>{label}</Text>
  </Pressable>;
}
