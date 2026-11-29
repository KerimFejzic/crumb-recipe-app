import { createContext, useCallback, useContext, useMemo, useState } from 'react';
import type { PropsWithChildren } from 'react';
import { recipes as initialRecipes } from '@/data/recipes';
import type { Recipe } from '@/types';

type RecipeInput = Omit<Recipe, 'id' | 'isFavorite'>;
type RecipeStore = {
  recipes: Recipe[];
  addRecipe: (recipe: RecipeInput) => string;
  updateRecipe: (id: string, recipe: RecipeInput) => void;
  removeRecipe: (id: string) => void;
  toggleFavorite: (id: string) => void;
};

const RecipesContext = createContext<RecipeStore | undefined>(undefined);

export function RecipesProvider({ children }: PropsWithChildren) {
  const [recipes, setRecipes] = useState<Recipe[]>(initialRecipes);
  const addRecipe = useCallback((data: RecipeInput) => {
    const id = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
    setRecipes((prev) => [{ ...data, id, isFavorite: false }, ...prev]);
    return id;
  }, []);
  const updateRecipe = useCallback((id: string, data: RecipeInput) => {
    setRecipes((prev) => prev.map((r) => r.id === id ? { ...r, ...data } : r));
  }, []);
  const removeRecipe = useCallback((id: string) => {
    setRecipes((prev) => prev.filter((r) => r.id !== id));
  }, []);
  const toggleFavorite = useCallback((id: string) => {
    setRecipes((prev) => prev.map((r) => r.id === id ? { ...r, isFavorite: !r.isFavorite } : r));
  }, []);
  const value = useMemo(() => ({ recipes, addRecipe, updateRecipe, removeRecipe, toggleFavorite }), [recipes, addRecipe, updateRecipe, removeRecipe, toggleFavorite]);
  return <RecipesContext.Provider value={value}>{children}</RecipesContext.Provider>;
}
export function useRecipes() {
  const ctx = useContext(RecipesContext);
  if (!ctx) throw new Error('useRecipes must be used inside RecipesProvider');
  return ctx;
}
