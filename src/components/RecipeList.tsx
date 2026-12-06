import { useCallback, useMemo, useState } from 'react';
import { ActivityIndicator, Alert, FlatList, Pressable, ScrollView, StyleSheet, Text, TextInput, View, useWindowDimensions } from 'react-native';
import { useFocusEffect, useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import RecipeCard from '@/components/RecipeCard';
import EmptyState from '@/components/EmptyState';
import FilterChip from '@/components/FilterChip';
import { FontSize, Radius, Spacing } from '@/constants/theme';
import { useRecipes } from '@/context/RecipesContext';
import { useTheme } from '@/hooks/use-theme';
import type { Recipe, RecipeCategory } from '@/types';

type Filter = RecipeCategory | 'All';
const categories: Filter[] = ['All', 'Breakfast', 'Lunch', 'Dinner', 'Dessert'];
export default function RecipeList({ favoritesOnly = false }: { favoritesOnly?: boolean }) {
  const theme = useTheme();
  const { recipes, refreshRecipes, removeRecipe, toggleFavorite } = useRecipes();
  const router = useRouter(); const insets = useSafeAreaInsets(); const { width } = useWindowDimensions();
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState<Filter>('All');
  const [sort, setSort] = useState<'default' | 'newest' | 'longest'>('default');
  const [status, setStatus] = useState<'loading' | 'error' | 'ready'>('loading');
  const [attempt, setAttempt] = useState(0);
  const [refreshing, setRefreshing] = useState(false);
  useFocusEffect(useCallback(() => {
    let ignore = false;
    setStatus('loading');
    refreshRecipes().then(() => { if (!ignore) setStatus('ready'); })
      .catch(() => { if (!ignore) setStatus('error'); });
    return () => { ignore = true; };
  }, [refreshRecipes, attempt]));
  const refresh = async () => {
    if (refreshing) return;
    setRefreshing(true);
    try { await refreshRecipes(); setStatus('ready'); } catch { setStatus('error'); } finally { setRefreshing(false); }
  };
  const visible = useMemo(() => {
    const result = recipes.filter((r) => (!favoritesOnly || r.isFavorite) && r.name.toLowerCase().includes(search.trim().toLowerCase()) && (filter === 'All' || r.category === filter));
    if (sort === 'longest') return [...result].sort((a, b) => b.cookingTime - a.cookingTime);
    if (sort === 'newest') return [...result].sort((a, b) => Number(b.id.split('-')[0]) - Number(a.id.split('-')[0]));
    return result;
  }, [recipes, favoritesOnly, filter, search, sort]);
  const columns = width >= 900 ? 3 : width >= 600 ? 2 : 1;
  const area = Math.min(width, 1180);
  const cardWidth = (area - Spacing.md * 2 - (columns - 1) * Spacing.md) / columns;
  const confirmDelete = (recipe: Recipe) => Alert.alert('Delete recipe?', `Remove "${recipe.name}"?`, [
    { text: 'Cancel', style: 'cancel' }, { text: 'Delete', style: 'destructive', onPress: () => removeRecipe(recipe.id) },
  ]);
  const header = <View style={styles.header}>
    <View style={styles.topRow}><View style={{ flex: 1 }}>
      <Text style={[styles.heading, { color: theme.text }]}>{favoritesOnly ? 'Saved Recipes' : 'Crumb'}</Text>
      <Text style={{ color: theme.muted }}>{favoritesOnly ? 'Your favorite dishes' : 'Your personal cookbook'}</Text>
    </View>{!favoritesOnly && <Pressable onPress={() => router.push('/new-recipe')} accessibilityRole="button"
      style={[styles.add, { backgroundColor: theme.primary }]}><Text style={{ color: theme.onPrimary, fontWeight: '700' }}>+ Add</Text></Pressable>}</View>
    <TextInput value={search} onChangeText={setSearch} placeholder="Search recipes..." placeholderTextColor={theme.muted}
      style={[styles.search, { color: theme.text, backgroundColor: theme.card, borderColor: theme.border }]} />
    <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.chips}>
      {categories.map((item) => <FilterChip key={item} label={item} selected={filter === item} onPress={() => setFilter(item)} />)}
    </ScrollView>
    <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.chips}>
      <FilterChip label="Original" selected={sort === 'default'} onPress={() => setSort('default')} />
      <FilterChip label="Newest" selected={sort === 'newest'} onPress={() => setSort('newest')} />
      <FilterChip label="Longest" selected={sort === 'longest'} onPress={() => setSort('longest')} />
    </ScrollView>
    <View style={styles.topRow}><Text style={{ color: theme.muted }}>{visible.length} shown · {recipes.length} total</Text>
      <Text style={{ color: theme.muted }}>{recipes.filter((r) => r.isFavorite).length} saved</Text></View>
  </View>;
  return <View style={{ flex: 1, backgroundColor: theme.background }}>
    {status === 'loading' ? <View style={styles.center}><ActivityIndicator color={theme.primary} size="large" /><Text style={{ color: theme.muted }}>Loading recipes...</Text></View> :
    status === 'error' ? <View style={styles.center}><EmptyState title="Could not load recipes" message="Check again and try loading your recipes." />
      <Pressable accessibilityRole="button" onPress={() => { setStatus('loading'); setAttempt((n) => n + 1); }} style={[styles.add, { backgroundColor: theme.primary }]}>
        <Text style={{ color: theme.onPrimary }}>Try again</Text></Pressable></View> :
    <FlatList key={columns} data={visible} numColumns={columns} columnWrapperStyle={columns > 1 ? { gap: Spacing.md } : undefined}
      keyExtractor={(r) => r.id} renderItem={({ item }) => <RecipeCard recipe={item} style={{ width: cardWidth }}
        onPress={() => router.push({ pathname: '/recipe/[id]', params: { id: item.id } })}
        onLongPress={() => confirmDelete(item)} onToggleFavorite={() => toggleFavorite(item.id)} />}
      ListHeaderComponent={header} ListHeaderComponentStyle={{ marginBottom: Spacing.md }}
      ListEmptyComponent={<EmptyState title={filter === 'All' && !favoritesOnly ? 'No recipes found' : 'No matching recipes'}
        message={favoritesOnly ? 'Save a recipe on the Home tab.' : 'Try another category or search.'} />}
      ItemSeparatorComponent={() => <View style={{ height: Spacing.md }} />}
      contentContainerStyle={{ padding: Spacing.md, paddingBottom: Spacing.lg + insets.bottom, flexGrow: 1, width: '100%', maxWidth: 1180, alignSelf: 'center' }}
      refreshing={refreshing} onRefresh={refresh} keyboardShouldPersistTaps="handled" />}
  </View>;
}
const styles = StyleSheet.create({ header: { gap: Spacing.md }, topRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: Spacing.md }, heading: { fontSize: FontSize.hero, fontWeight: '800' }, add: { paddingHorizontal: 16, paddingVertical: 12, borderRadius: Radius.md }, search: { borderWidth: 1, borderRadius: Radius.md, padding: 14, fontSize: FontSize.body }, chips: { flexDirection: 'row', gap: Spacing.sm }, center: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: Spacing.lg, gap: Spacing.md } });
