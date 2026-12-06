import type { Recipe } from '@/types';
import { recipes as startingRecipes } from './recipes';

// A fake asynchronous backend for Labs 6 and 9. Data resets when the app restarts.
let database: Recipe[] = startingRecipes.map((recipe) => ({ ...recipe }));
const wait = (ms: number) => new Promise<void>((resolve) => setTimeout(resolve, ms));

export async function fetchRecipes(options: { fail?: boolean } = {}): Promise<Recipe[]> {
  await wait(800);
  if (options.fail) throw new Error('Could not load recipes');
  return [...database];
}
export function getRecipe(id: string): Recipe | undefined { return database.find((r) => r.id === id); }
export async function saveRecipe(input: Omit<Recipe, 'id'>): Promise<Recipe> {
  await wait(600);
  const result: Recipe = { ...input, id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}` };
  database = [result, ...database];
  return result;
}
export async function updateRecipe(id: string, input: Omit<Recipe, 'id'>): Promise<Recipe | undefined> {
  await wait(600);
  let updated: Recipe | undefined;
  database = database.map((r) => {
    if (r.id !== id) return r;
    updated = { ...input, id }; return updated;
  });
  return updated;
}
export function deleteRecipe(id: string) { database = database.filter((r) => r.id !== id); }
export function setFavorite(id: string, favorite: boolean) {
  database = database.map((r) => r.id === id ? { ...r, isFavorite: favorite } : r);
}
