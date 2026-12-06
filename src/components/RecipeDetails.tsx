import { Image, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { FontSize, Radius, Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';
import type { Recipe } from '@/types';

type RecipeDetailsProps = { recipe: Recipe; onBack?: () => void };

function DetailRow({ label, value }: { label: string; value: string }) {
  const theme = useTheme();
  return (
    <View style={[styles.infoRow, { borderBottomColor: theme.border }]}>
      <Text style={[styles.infoLabel, { color: theme.muted }]}>{label}</Text>
      <Text style={[styles.infoValue, { color: theme.text }]}>{value}</Text>
    </View>
  );
}

export default function RecipeDetails({ recipe, onBack }: RecipeDetailsProps) {
  const theme = useTheme();
  return (
    <ScrollView style={{ flex: 1, backgroundColor: theme.background }} contentContainerStyle={styles.scrollContent}>
      <View style={styles.content}>
        <Image source={{ uri: recipe.photoUrl }} style={styles.photo} resizeMode="cover" />
        <Text style={[styles.title, { color: theme.text }]}>{recipe.name}</Text>
        <DetailRow label="Category" value={recipe.category} />
        <DetailRow label="Cooking time" value={`${recipe.cookingTime} min`} />
        <DetailRow label="Servings" value={String(recipe.servings)} />
        <DetailRow label="Favorite" value={recipe.isFavorite ? 'Yes' : 'No'} />

        <Text style={[styles.section, { color: theme.text }]}>Ingredients</Text>
        {recipe.ingredients.map((ingredient, index) => (
          <Text key={`${index}-${ingredient}`} style={[styles.listText, { color: theme.text }]}>• {ingredient}</Text>
        ))}

        <Text style={[styles.section, { color: theme.text }]}>Instructions</Text>
        {recipe.instructions.map((step, index) => (
          <View key={index} style={styles.stepRow}>
            <Text style={[styles.stepNumber, { color: theme.primary }]}>{index + 1}.</Text>
            <Text style={[styles.stepText, { color: theme.text }]}>{step}</Text>
          </View>
        ))}
        {recipe.notes ? (
          <>
            <Text style={[styles.section, { color: theme.text }]}>Notes</Text>
            <Text style={[styles.listText, { color: theme.text }]}>{recipe.notes}</Text>
          </>
        ) : null}
        {onBack && <Pressable accessibilityRole="button" onPress={onBack} style={{ marginTop: 20, padding: 14, backgroundColor: theme.primary, borderRadius: Radius.md }}><Text style={{ textAlign: 'center', color: theme.onPrimary, fontWeight: '700' }}>Back to recipes</Text></Pressable>}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scrollContent: { padding: Spacing.md, paddingBottom: Spacing.xl },
  content: { width: '100%', maxWidth: 600, alignSelf: 'center', gap: Spacing.sm },
  photo: { width: '100%', aspectRatio: 16 / 9, borderRadius: Radius.md },
  title: { fontSize: FontSize.hero, fontWeight: '800', marginTop: Spacing.sm },
  infoRow: { flexDirection: 'row', gap: Spacing.md, justifyContent: 'space-between', borderBottomWidth: 1, paddingVertical: Spacing.sm },
  infoLabel: { fontSize: FontSize.body, flexShrink: 1 },
  infoValue: { fontSize: FontSize.body, fontWeight: '600', textAlign: 'right', flexShrink: 1 },
  section: { fontSize: FontSize.title, fontWeight: '700', marginTop: Spacing.md },
  listText: { fontSize: FontSize.body, lineHeight: 25 },
  stepRow: { flexDirection: 'row', gap: Spacing.sm },
  stepNumber: { fontSize: FontSize.body, fontWeight: '700' },
  stepText: { fontSize: FontSize.body, lineHeight: 25, flexShrink: 1, flex: 1 },
});
