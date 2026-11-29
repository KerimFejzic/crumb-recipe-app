import { useEffect, useState } from 'react';
import { Alert, KeyboardAvoidingView, Platform, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { FontSize, Radius, Spacing } from '@/constants/theme';
import { useRecipes } from '@/context/RecipesContext';
import { useTheme } from '@/hooks/use-theme';
import type { RecipeCategory } from '@/types';

const categories: RecipeCategory[] = ['Breakfast', 'Lunch', 'Dinner', 'Dessert'];
export default function RecipeForm() {
  const { id } = useLocalSearchParams<{ id?: string }>();
  const { recipes, addRecipe, updateRecipe } = useRecipes();
  const router = useRouter();
  const theme = useTheme();
  const original = recipes.find((r) => r.id === id);
  const [name, setName] = useState(original?.name || '');
  const [category, setCategory] = useState<RecipeCategory>(original?.category || 'Dinner');
  const [minutes, setMinutes] = useState(String(original?.cookingTime || ''));
  const [servings, setServings] = useState(String(original?.servings || ''));
  const [ingredients, setIngredients] = useState(original?.ingredients.join('\n') || '');
  const [instructions, setInstructions] = useState(original?.instructions.join('\n') || '');
  const [photoUrl, setPhotoUrl] = useState(original?.photoUrl || '');
  const [notes, setNotes] = useState(original?.notes || '');
  // Keep fields in sync if a different recipe is edited without unmounting this screen.
  useEffect(() => {
    setName(original?.name || ''); setCategory(original?.category || 'Dinner');
    setMinutes(original ? String(original.cookingTime) : '');
    setServings(original ? String(original.servings) : '');
    setIngredients(original?.ingredients.join('\n') || '');
    setInstructions(original?.instructions.join('\n') || '');
    setPhotoUrl(original?.photoUrl || ''); setNotes(original?.notes || '');
  }, [id]);
  const save = () => {
    const parsedMinutes = Number(minutes), parsedServings = Number(servings);
    const ingredientList = ingredients.split('\n').map((x) => x.trim()).filter(Boolean);
    const stepList = instructions.split('\n').map((x) => x.trim()).filter(Boolean);
    if (!name.trim() || !Number.isInteger(parsedMinutes) || parsedMinutes <= 0 || !Number.isInteger(parsedServings) || parsedServings <= 0 || !ingredientList.length || !stepList.length) {
      Alert.alert('Check your recipe', 'Enter a recipe name, positive whole numbers for minutes and servings, and at least one ingredient and one instruction.'); return;
    }
    const data = { name: name.trim(), category, cookingTime: parsedMinutes, servings: parsedServings,
      ingredients: ingredientList, instructions: stepList, photoUrl: photoUrl.trim() || 'https://picsum.photos/seed/crumb-new-recipe/600/400', notes: notes.trim() };
    if (original) { updateRecipe(original.id, data); router.back(); }
    else { const newId = addRecipe(data); router.replace({ pathname: '/recipe/[id]', params: { id: newId } }); }
  };
  const field = (label: string, value: string, change: (value: string) => void, multi = false, keyboardType: 'default' | 'number-pad' = 'default') => <View style={styles.field}>
    <Text style={[styles.label, { color: theme.text }]}>{label}</Text>
    <TextInput accessibilityLabel={label} value={value} onChangeText={change} keyboardType={keyboardType} multiline={multi}
      placeholder={label} placeholderTextColor={theme.muted} textAlignVertical={multi ? 'top' : 'center'}
      style={[styles.input, multi && { minHeight: 90 }, { color: theme.text, backgroundColor: theme.card, borderColor: theme.border }]} />
  </View>;
  return <KeyboardAvoidingView style={{ flex: 1, backgroundColor: theme.background }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
    <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
      <Text style={[styles.heading, { color: theme.text }]}>{original ? 'Edit Recipe' : 'Add Recipe'}</Text>
      {field('Recipe name', name, setName)}
      <Text style={[styles.label, { color: theme.text }]}>Category</Text>
      <View style={styles.chips}>{categories.map((x) => <Pressable key={x} onPress={() => setCategory(x)}
        style={[styles.chip, { backgroundColor: category === x ? theme.primary : theme.card, borderColor: theme.border }]}>
        <Text style={{ color: category === x ? theme.onPrimary : theme.text }}>{x}</Text>
      </Pressable>)}</View>
      <View style={styles.row}>
        <View style={{ flex: 1 }}>{field('Cooking time (minutes)', minutes, setMinutes, false, 'number-pad')}</View>
        <View style={{ flex: 1 }}>{field('Servings', servings, setServings, false, 'number-pad')}</View>
      </View>
      {field('Ingredients (one per line)', ingredients, setIngredients, true)}
      {field('Instructions (one step per line)', instructions, setInstructions, true)}
      {field('Photo URL (optional)', photoUrl, setPhotoUrl)}
      {field('Notes (optional)', notes, setNotes, true)}
      <Text style={{ color: theme.muted, fontSize: 13 }}>Changes are stored only while the app is open. Persistent storage and camera uploads are planned for later milestones.</Text>
      <Pressable onPress={save} accessibilityRole="button" style={[styles.submit, { backgroundColor: theme.primary }]}><Text style={{ color: theme.onPrimary, fontWeight: '700', fontSize: 16 }}>{original ? 'Save Changes' : 'Create Recipe'}</Text></Pressable>
    </ScrollView>
  </KeyboardAvoidingView>;
}
const styles = StyleSheet.create({
  content: { padding: Spacing.md, paddingBottom: 70, gap: Spacing.md, width: '100%', maxWidth: 650, alignSelf: 'center' },
  heading: { fontSize: FontSize.hero, fontWeight: '800' },
  field: { gap: Spacing.sm }, label: { fontWeight: '600', fontSize: FontSize.body },
  input: { borderWidth: 1, borderRadius: Radius.md, padding: 12, fontSize: FontSize.body },
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  chip: { paddingHorizontal: 14, paddingVertical: 9, borderRadius: Radius.pill, borderWidth: 1 },
  row: { flexDirection: 'row', gap: Spacing.md },
  submit: { padding: 16, alignItems: 'center', borderRadius: Radius.md, marginTop: 10 },
});
