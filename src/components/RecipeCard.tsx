import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
import type { StyleProp, ViewStyle } from 'react-native';
import { FontSize, Radius, Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';
import type { Recipe } from '@/types';
type Props = { recipe: Recipe; style?: StyleProp<ViewStyle>; onPress: () => void; onLongPress: () => void; onToggleFavorite: () => void };
export default function RecipeCard({ recipe, style, onPress, onLongPress, onToggleFavorite }: Props) {
  const theme = useTheme();
  return <Pressable onPress={onPress} onLongPress={onLongPress} accessibilityRole="button"
    accessibilityLabel={`${recipe.name}, ${recipe.category}, ${recipe.cookingTime} minutes, serves ${recipe.servings}`}
    accessibilityHint="Open recipe. Long press to delete." android_ripple={{ color: theme.border }}
    style={({ pressed }) => [styles.card, { backgroundColor: theme.card, borderColor: theme.border }, pressed && { opacity: 0.7 }, style]}>
    <View><Image source={{ uri: recipe.photoUrl }} style={styles.photo} resizeMode="cover" />
      <Text style={[styles.badge, { backgroundColor: theme.primary, color: theme.onPrimary }]}>{recipe.category}</Text>
    </View>
    <View style={styles.body}><View style={styles.row}>
      <Text numberOfLines={2} style={[styles.title, { color: theme.text }]}>{recipe.name}</Text>
      <Pressable onPress={(event) => { event.stopPropagation(); onToggleFavorite(); }} accessibilityRole="button"
        accessibilityLabel={recipe.isFavorite ? 'Remove from saved' : 'Save recipe'} hitSlop={10}>
        <Text style={{ color: theme.primary, fontSize: 25 }}>{recipe.isFavorite ? '♥' : '♡'}</Text>
      </Pressable>
    </View><Text style={{ color: theme.muted }}>{recipe.cookingTime} min · Serves {recipe.servings}</Text></View>
  </Pressable>;
}
const styles = StyleSheet.create({ card: { borderRadius: Radius.md, borderWidth: 1, overflow: 'hidden' }, photo: { width: '100%', aspectRatio: 16 / 9 }, badge: { position: 'absolute', right: 8, top: 8, overflow: 'hidden', borderRadius: Radius.pill, paddingHorizontal: 8, paddingVertical: 4, fontSize: FontSize.small }, body: { padding: Spacing.md, gap: Spacing.sm }, row: { flexDirection: 'row', alignItems: 'center', gap: Spacing.sm }, title: { fontSize: FontSize.title, fontWeight: '700', flex: 1 } });
