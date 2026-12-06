import { useMemo, useRef, useState } from 'react';
import { ActivityIndicator, KeyboardAvoidingView, Platform, Pressable, ScrollView, Switch, Text, TextInput, View } from 'react-native';
import { useHeaderHeight } from 'expo-router/react-navigation';
import FormField from '@/components/FormField';
import FilterChip from '@/components/FilterChip';
import { Radius, Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';
import type { RecipeCategory } from '@/types';
import { emptyRecipeForm, validateRecipe } from '@/utils/validate-recipe';
import type { RecipeFormValues } from '@/utils/validate-recipe';
const categories: RecipeCategory[] = ['Breakfast', 'Lunch', 'Dinner', 'Dessert'];
type Props = { initialValues?: RecipeFormValues; submitLabel: string; onSubmit: (values: RecipeFormValues) => Promise<void> };
export default function RecipeForm({ initialValues = emptyRecipeForm, submitLabel, onSubmit }: Props) {
  const t = useTheme(); const headerHeight = useHeaderHeight();
  const [values, setValues] = useState<RecipeFormValues>(initialValues);
  const [attempted, setAttempted] = useState(false); const [saving, setSaving] = useState(false);
  const savingLock = useRef(false);
  const errors = useMemo(() => validateRecipe(values), [values]);
  const nameRef = useRef<TextInput>(null), ingredientsRef = useRef<TextInput>(null), instructionsRef = useRef<TextInput>(null), photoRef = useRef<TextInput>(null), notesRef = useRef<TextInput>(null), minutesRef = useRef<TextInput>(null), servingsRef = useRef<TextInput>(null);
  function set<K extends keyof RecipeFormValues>(key: K, value: RecipeFormValues[K]) { setValues((v) => ({ ...v, [key]: value })); }
  async function submit() {
    if (savingLock.current) return;
    setAttempted(true);
    if (Object.keys(errors).length) return;
    savingLock.current = true;
    setSaving(true);
    try { await onSubmit(values); } catch { savingLock.current = false; setSaving(false); }
  }
  return <KeyboardAvoidingView style={{ flex: 1, backgroundColor: t.background }} behavior={Platform.OS === 'ios' ? 'padding' : 'height'} keyboardVerticalOffset={headerHeight}>
    <ScrollView keyboardShouldPersistTaps="handled" keyboardDismissMode="on-drag"
      contentContainerStyle={{ gap: Spacing.md, padding: Spacing.md, paddingBottom: 90, width: '100%', maxWidth: 650, alignSelf: 'center' }}>
      <FormField ref={nameRef} label="Recipe name" value={values.name} onChangeText={(v) => set('name', v)} error={attempted ? errors.name : undefined}
        placeholder="e.g. Chicken Curry" returnKeyType="next" submitBehavior="submit" autoCapitalize="words" onSubmitEditing={() => ingredientsRef.current?.focus()} />
      <Text style={{ color: t.text, fontWeight: '600' }}>Category</Text>
      <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: Spacing.sm }}>
        {categories.map((c) => <FilterChip key={c} label={c} selected={values.category === c} onPress={() => set('category', c)} />)}
      </View>
      {attempted && errors.category && <Text style={{ color: t.danger }}>{errors.category}</Text>}
      <FormField ref={ingredientsRef} label="Ingredients (one per line)" value={values.ingredients} onChangeText={(v) => set('ingredients', v)} multiline
        style={{ minHeight: 110 }} error={attempted ? errors.ingredients : undefined} placeholder="200g pasta" returnKeyType="next" submitBehavior="submit" onSubmitEditing={() => instructionsRef.current?.focus()} />
      <FormField ref={instructionsRef} label="Instructions (one step per line)" value={values.instructions} onChangeText={(v) => set('instructions', v)} multiline
        style={{ minHeight: 120 }} error={attempted ? errors.instructions : undefined} returnKeyType="next" submitBehavior="submit" onSubmitEditing={() => photoRef.current?.focus()} />
      <FormField ref={photoRef} label="Photo URL (optional)" value={values.photoUrl} onChangeText={(v) => set('photoUrl', v)} keyboardType="url"
        autoCapitalize="none" returnKeyType="next" submitBehavior="submit" onSubmitEditing={() => values.addNotes ? notesRef.current?.focus() : minutesRef.current?.focus()} />
      <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
        <Text style={{ color: t.text, fontWeight: '600' }}>Add notes (optional)</Text>
        <Switch value={values.addNotes} onValueChange={(v) => set('addNotes', v)} trackColor={{ true: t.primary }} />
      </View>
      {values.addNotes && <FormField ref={notesRef} label="Notes" value={values.notes} onChangeText={(v) => set('notes', v)} multiline
        style={{ minHeight: 82 }} returnKeyType="next" submitBehavior="submit" onSubmitEditing={() => minutesRef.current?.focus()} />}
      <FormField ref={minutesRef} label="Cooking time (minutes)" value={values.cookingTime} onChangeText={(v) => set('cookingTime', v)}
        keyboardType="decimal-pad" error={attempted ? errors.cookingTime : undefined} returnKeyType="next" submitBehavior="submit" onSubmitEditing={() => servingsRef.current?.focus()} />
      <FormField ref={servingsRef} label="Servings" value={values.servings} onChangeText={(v) => set('servings', v)} keyboardType="number-pad" error={attempted ? errors.servings : undefined} />
      <Text style={{ color: t.muted, fontSize: 12 }}>This lab uses a mock API. Changes reset after restarting the application.</Text>
      <Pressable onPress={submit} disabled={saving} accessibilityRole="button" style={{ backgroundColor: t.primary, borderRadius: Radius.md, minHeight: 52, alignItems: 'center', justifyContent: 'center', opacity: saving ? 0.6 : 1 }}>
        {saving ? <ActivityIndicator color={t.onPrimary} /> : <Text style={{ color: t.onPrimary, fontWeight: '700', fontSize: 16 }}>{submitLabel}</Text>}
      </Pressable>
    </ScrollView>
  </KeyboardAvoidingView>;
}
