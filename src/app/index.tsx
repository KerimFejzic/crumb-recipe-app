import { useMemo, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, TextInput, View, useWindowDimensions } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import RecipeCard from '@/components/RecipeCard';
import RecipeDetails from '@/components/RecipeDetails';
import { FontSize, Radius, Spacing } from '@/constants/theme';
import { recipes } from '@/data/recipes';
import { useTheme } from '@/hooks/use-theme';
import type { Recipe, RecipeCategory } from '@/types';

const categories: Array<'All' | RecipeCategory> = ['All', 'Breakfast', 'Lunch', 'Dinner', 'Dessert'];

export default function HomeScreen() {
  const theme = useTheme();
  const insets = useSafeAreaInsets();
  const { width } = useWindowDimensions();
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState<'All' | RecipeCategory>('All');
  const [selected, setSelected] = useState<Recipe | null>(null);

  const visibleRecipes = useMemo(() => recipes.filter((recipe) => {
    const matchesSearch = recipe.name.toLowerCase().includes(search.trim().toLowerCase());
    return matchesSearch && (category === 'All' || recipe.category === category);
  }), [search, category]);

  // Summary numbers are derived from the data, not stored in state.
  const totalMinutes = visibleRecipes.reduce((sum, item) => sum + item.cookingTime, 0);
  const favorites = visibleRecipes.reduce((count, item) => count + (item.isFavorite ? 1 : 0), 0);

  // One column on phones, two >=600 dp, three >=900 dp.
  const columns = width >= 900 ? 3 : width >= 600 ? 2 : 1;
  const contentWidth = Math.min(width, 1180);
  const cardWidth = Math.max(0, (contentWidth - 2 * Spacing.md - (columns - 1) * Spacing.md) / columns);

  if (selected) {
    return (
      <View style={{ flex: 1, backgroundColor: theme.background, paddingBottom: insets.bottom }}>
        <Pressable onPress={() => setSelected(null)} style={styles.backButton} accessibilityRole="button">
          <Text style={{ color: theme.primary, fontSize: FontSize.body }}>← Back to recipes</Text>
        </Pressable>
        <RecipeDetails recipe={selected} />
      </View>
    );
  }

  return (
    <ScrollView
      style={{ flex: 1, backgroundColor: theme.background }}
      contentContainerStyle={[styles.container, { paddingBottom: Spacing.md + insets.bottom }]}
      keyboardShouldPersistTaps="handled"
    >
      <Text style={[styles.heading, { color: theme.text }]}>Crumb</Text>
      <Text style={[styles.subtitle, { color: theme.muted }]}>Your recipe collection</Text>

      <TextInput
        style={[styles.search, { borderColor: theme.border, color: theme.text, backgroundColor: theme.card }]}
        placeholder="Search recipes..."
        placeholderTextColor={theme.muted}
        value={search}
        onChangeText={setSearch}
        accessibilityLabel="Search recipes"
      />

      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.chips}>
        {categories.map((item) => {
          const active = category === item;
          return (
            <Pressable
              key={item}
              accessibilityRole="button"
              accessibilityState={{ selected: active }}
              onPress={() => setCategory(item)}
              style={[styles.chip, { borderColor: active ? theme.primary : theme.border, backgroundColor: active ? theme.primary : theme.card }]}
            >
              <Text style={[styles.chipText, { color: active ? theme.onPrimary : theme.text }]}>{item}</Text>
            </Pressable>
          );
        })}
      </ScrollView>

      <View style={styles.statsRow}>
        {[
          { number: String(visibleRecipes.length), label: 'Recipes' },
          { number: String(favorites), label: 'Favorites' },
          { number: String(totalMinutes), label: 'Total min' },
        ].map((stat) => (
          <View key={stat.label} style={[styles.statBox, { backgroundColor: theme.card, borderColor: theme.border }]}>
            <Text style={[styles.statNumber, { color: theme.text }]}>{stat.number}</Text>
            <Text style={[styles.statLabel, { color: theme.muted }]}>{stat.label}</Text>
          </View>
        ))}
      </View>

      <Text style={[styles.count, { color: theme.muted }]}>
        {visibleRecipes.length} {visibleRecipes.length === 1 ? 'recipe' : 'recipes'}
      </Text>
      <View style={styles.grid}>
        {visibleRecipes.map((recipe) => (
          <RecipeCard
            key={recipe.id}
            recipe={recipe}
            style={{ width: cardWidth }}
            onPress={() => setSelected(recipe)}
          />
        ))}
      </View>
      {visibleRecipes.length === 0 ? (
        <Text style={[styles.empty, { color: theme.muted }]}>No recipes found.</Text>
      ) : null}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    width: '100%', maxWidth: 1180, alignSelf: 'center', padding: Spacing.md,
    gap: Spacing.md,
  },
  heading: { fontSize: FontSize.hero, fontWeight: '800' },
  subtitle: { fontSize: FontSize.small, marginTop: -Spacing.sm },
  search: { borderWidth: 1, borderRadius: Radius.md, padding: Spacing.md, fontSize: FontSize.body },
  chips: { flexDirection: 'row', gap: Spacing.sm, paddingVertical: Spacing.xs },
  chip: { paddingVertical: Spacing.sm, paddingHorizontal: Spacing.md, borderWidth: 1, borderRadius: Radius.pill },
  chipText: { fontSize: FontSize.small, fontWeight: '600' },
  statsRow: { flexDirection: 'row', gap: Spacing.sm },
  statBox: { flex: 1, minWidth: 0, padding: Spacing.sm, borderWidth: 1, borderRadius: Radius.md, alignItems: 'center', gap: Spacing.xs },
  statNumber: { fontSize: FontSize.title, fontWeight: '800', textAlign: 'center' },
  statLabel: { fontSize: FontSize.small, textAlign: 'center', flexShrink: 1 },
  count: { fontSize: FontSize.small, fontWeight: '600' },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: Spacing.md },
  empty: { fontSize: FontSize.body, textAlign: 'center', padding: Spacing.xl },
  backButton: { paddingHorizontal: Spacing.md, paddingVertical: Spacing.sm },
});
