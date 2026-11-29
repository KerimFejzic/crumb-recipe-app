import { useMemo, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, TextInput, View, useWindowDimensions } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import RecipeCard from '@/components/RecipeCard';
import { FontSize, Radius, Spacing } from '@/constants/theme';
import { useRecipes } from '@/context/RecipesContext';
import { useTheme } from '@/hooks/use-theme';
import type { RecipeCategory } from '@/types';

type Props = { favoritesOnly?: boolean };
const categories: Array<'All' | RecipeCategory> = ['All', 'Breakfast', 'Lunch', 'Dinner', 'Dessert'];

export default function RecipeList({ favoritesOnly = false }: Props) {
  const theme = useTheme();
  const { recipes, toggleFavorite } = useRecipes();
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { width } = useWindowDimensions();
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState<'All' | RecipeCategory>('All');
  const visible = useMemo(() => recipes.filter((r) =>
    (!favoritesOnly || r.isFavorite) && r.name.toLowerCase().includes(search.trim().toLowerCase())
    && (category === 'All' || r.category === category)), [recipes, favoritesOnly, search, category]);
  const columns = width >= 900 ? 3 : width >= 600 ? 2 : 1;
  const area = Math.min(width, 1180);
  const cardWidth = (area - Spacing.md * 2 - (columns - 1) * Spacing.md) / columns;
  const favoriteCount = recipes.filter((r) => r.isFavorite).length;
  return (
    <ScrollView style={{ flex: 1, backgroundColor: theme.background }} keyboardShouldPersistTaps="handled"
      contentContainerStyle={[styles.container, { paddingBottom: Spacing.xl + insets.bottom }]}>
      <View style={styles.topRow}>
        <View style={{ flex: 1 }}><Text style={[styles.heading, { color: theme.text }]}>{favoritesOnly ? 'Saved Recipes' : 'Crumb'}</Text>
          <Text style={{ color: theme.muted }}>{favoritesOnly ? 'Your favorite dishes' : 'Your recipe collection'}</Text></View>
        {!favoritesOnly && <Pressable accessibilityRole="button" onPress={() => router.push('/recipe-form')}
          style={[styles.addButton, { backgroundColor: theme.primary }]}><Text style={{ color: theme.onPrimary, fontSize: 16, fontWeight: '700' }}>+ Add</Text></Pressable>}
      </View>
      <TextInput value={search} onChangeText={setSearch} placeholder="Search recipes..." placeholderTextColor={theme.muted}
        accessibilityLabel="Search recipes" style={[styles.search, { color: theme.text, backgroundColor: theme.card, borderColor: theme.border }]} />
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.chips}>
        {categories.map((item) => <Pressable key={item} onPress={() => setCategory(item)}
          accessibilityRole="button" accessibilityState={{ selected: category === item }}
          style={[styles.chip, { borderColor: theme.border, backgroundColor: category === item ? theme.primary : theme.card }]}>
          <Text style={{ color: category === item ? theme.onPrimary : theme.text, fontWeight: '600' }}>{item}</Text>
        </Pressable>)}
      </ScrollView>
      <View style={styles.stats}>
        <Text style={{ color: theme.muted }}>{visible.length} {visible.length === 1 ? 'recipe' : 'recipes'} shown</Text>
        <Text style={{ color: theme.muted }}>{favoriteCount} saved</Text>
      </View>
      <View style={styles.grid}>
        {visible.map((r) => <RecipeCard key={r.id} recipe={r} style={{ width: cardWidth }}
          onPress={() => router.push({ pathname: '/recipe/[id]', params: { id: r.id } })}
          onToggleFavorite={() => toggleFavorite(r.id)} />)}
      </View>
      {!visible.length && <Text style={[styles.empty, { color: theme.muted }]}>{favoritesOnly ? 'No saved recipes yet. Tap a heart on Home to save one.' : 'No recipes match your search.'}</Text>}
    </ScrollView>
  );
}
const styles = StyleSheet.create({
  container: { padding: Spacing.md, width: '100%', maxWidth: 1180, alignSelf: 'center', gap: Spacing.md },
  topRow: { flexDirection: 'row', alignItems: 'center', gap: Spacing.sm },
  heading: { fontSize: FontSize.hero, fontWeight: '800' },
  addButton: { paddingVertical: 12, paddingHorizontal: 16, borderRadius: Radius.md },
  search: { borderWidth: 1, padding: Spacing.md, borderRadius: Radius.md, fontSize: FontSize.body },
  chips: { gap: Spacing.sm, paddingVertical: Spacing.xs },
  chip: { borderRadius: Radius.pill, borderWidth: 1, paddingHorizontal: Spacing.md, paddingVertical: Spacing.sm },
  stats: { flexDirection: 'row', justifyContent: 'space-between' },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: Spacing.md },
  empty: { padding: Spacing.lg, textAlign: 'center', fontSize: FontSize.body },
});
