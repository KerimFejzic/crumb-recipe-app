import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
import type { StyleProp, ViewStyle } from 'react-native';
import { FontSize, Radius, Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';
import type { Recipe } from '@/types';

type RecipeCardProps = {
  recipe: Recipe;
  style?: StyleProp<ViewStyle>;
  onPress?: () => void;
};

export default function RecipeCard({ recipe, style, onPress }: RecipeCardProps) {
  const theme = useTheme();

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`Open ${recipe.name}`}
      onPress={() => {
        console.log('Open recipe:', recipe.id);
        onPress?.();
      }}
      style={({ pressed }) => [
        styles.card,
        { backgroundColor: theme.card, borderColor: theme.border },
        pressed && styles.pressed,
        style,
      ]}
    >
      <View>
        <Image source={{ uri: recipe.photoUrl }} style={styles.photo} resizeMode="cover" />
        <Text
          style={[styles.badge, { backgroundColor: theme.primary, color: theme.onPrimary }]}
        >
          {recipe.category}
        </Text>
      </View>
      <View style={styles.body}>
        <View style={styles.titleRow}>
          <Text style={[styles.name, { color: theme.text }]}>{recipe.name}</Text>
          <Text style={[styles.favorite, { color: theme.primary }]} accessibilityLabel={recipe.isFavorite ? 'Favorite recipe' : 'Not a favorite'}>
            {recipe.isFavorite ? '♥' : '♡'}
          </Text>
        </View>
        <Text style={[styles.meta, { color: theme.muted }]}>
          {recipe.cookingTime} min · Serves {recipe.servings}
        </Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    overflow: 'hidden',
    borderRadius: Radius.md,
    borderWidth: 1,
    minWidth: 0,
  },
  pressed: { opacity: 0.65 },
  photo: { width: '100%', aspectRatio: 16 / 9 },
  badge: {
    position: 'absolute',
    top: Spacing.sm,
    right: Spacing.sm,
    paddingHorizontal: Spacing.sm,
    paddingVertical: Spacing.xs,
    borderRadius: Radius.pill,
    fontSize: FontSize.small,
    fontWeight: '600',
    overflow: 'hidden',
  },
  body: { padding: Spacing.md, gap: Spacing.sm },
  titleRow: { flexDirection: 'row', gap: Spacing.sm, alignItems: 'flex-start' },
  name: { flex: 1, minWidth: 0, fontSize: FontSize.title, fontWeight: '700' },
  favorite: { fontSize: 24 },
  meta: { fontSize: FontSize.small },
});
