import type { Recipe, RecipeCategory } from '@/types';
export type RecipeFormValues = {
  name: string; category: RecipeCategory | ''; cookingTime: string; servings: string;
  ingredients: string; instructions: string; photoUrl: string; addNotes: boolean; notes: string;
};
export type RecipeFormErrors = Partial<Record<keyof RecipeFormValues, string>>;
export const emptyRecipeForm: RecipeFormValues = { name: '', category: '', cookingTime: '', servings: '', ingredients: '', instructions: '', photoUrl: '', addNotes: false, notes: '' };
export function toFormValues(recipe: Recipe): RecipeFormValues {
  return { name: recipe.name, category: recipe.category, cookingTime: String(recipe.cookingTime), servings: String(recipe.servings),
    ingredients: recipe.ingredients.join('\n'), instructions: recipe.instructions.join('\n'), photoUrl: recipe.photoUrl,
    addNotes: Boolean(recipe.notes), notes: recipe.notes || '' };
}
export function parseNumber(text: string): number { return Number(text.trim().replace(',', '.')); }
export function validateRecipe(values: RecipeFormValues): RecipeFormErrors {
  const errors: RecipeFormErrors = {};
  if (!values.name.trim()) errors.name = 'Enter a recipe name.';
  if (!values.category) errors.category = 'Choose a category.';
  if (!values.cookingTime.trim() || !Number.isFinite(parseNumber(values.cookingTime)) || parseNumber(values.cookingTime) <= 0) errors.cookingTime = 'Cooking time must be a positive number.';
  if (!values.servings.trim() || !Number.isInteger(parseNumber(values.servings)) || parseNumber(values.servings) <= 0) errors.servings = 'Servings must be a positive whole number.';
  if (!values.ingredients.split('\n').some((x) => x.trim())) errors.ingredients = 'Add at least one ingredient.';
  if (!values.instructions.split('\n').some((x) => x.trim())) errors.instructions = 'Add at least one instruction.';
  return errors;
}
export function recipeFromForm(v: RecipeFormValues, favorite = false): Omit<Recipe, 'id'> {
  return { name: v.name.trim(), category: v.category as RecipeCategory, cookingTime: parseNumber(v.cookingTime), servings: parseNumber(v.servings),
    ingredients: v.ingredients.split('\n').map((s) => s.trim()).filter(Boolean), instructions: v.instructions.split('\n').map((s) => s.trim()).filter(Boolean),
    photoUrl: v.photoUrl.trim() || 'https://picsum.photos/seed/crumb-new/600/400', isFavorite: favorite,
    notes: v.addNotes ? v.notes.trim() : '' };
}
