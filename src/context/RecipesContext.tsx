import { createContext, useCallback, useContext, useMemo, useState } from 'react';
import type { PropsWithChildren } from 'react';
import { recipes as initialRecipes } from '@/data/recipes';
import * as api from '@/data/api';
import type { Recipe } from '@/types';

type RecipeInput = Omit<Recipe, 'id'>;
type Store = {
  recipes: Recipe[];
  refreshRecipes: (options?: { fail?: boolean }) => Promise<Recipe[]>;
  addRecipe: (data: RecipeInput) => Promise<Recipe>;
  updateRecipe: (id: string, data: RecipeInput) => Promise<Recipe | undefined>;
  removeRecipe: (id: string) => void;
  toggleFavorite: (id: string) => void;
};
const Context = createContext<Store | null>(null);
export function RecipesProvider({ children }: PropsWithChildren) {
  const [recipes, setRecipes] = useState<Recipe[]>(initialRecipes);
  const refreshRecipes = useCallback(async (options?: { fail?: boolean }) => {
    const data = await api.fetchRecipes(options);
    setRecipes(data); return data;
  }, []);
  const addRecipe = useCallback(async (data: RecipeInput) => {
    const result = await api.saveRecipe(data);
    setRecipes((r) => [result, ...r]); return result;
  }, []);
  const updateRecipe = useCallback(async (id: string, data: RecipeInput) => {
    const result = await api.updateRecipe(id, data);
    if (result) setRecipes((r) => r.map((x) => x.id === id ? result : x));
    return result;
  }, []);
  const removeRecipe = useCallback((id: string) => {
    api.deleteRecipe(id);
    setRecipes((r) => r.filter((x) => x.id !== id));
  }, []);
  const toggleFavorite = useCallback((id: string) => {
    setRecipes((r) => r.map((x) => {
      if (x.id !== id) return x;
      api.setFavorite(id, !x.isFavorite);
      return { ...x, isFavorite: !x.isFavorite };
    }));
  }, []);
  const value = useMemo(() => ({ recipes, refreshRecipes, addRecipe, updateRecipe, removeRecipe, toggleFavorite }), [recipes, refreshRecipes, addRecipe, updateRecipe, removeRecipe, toggleFavorite]);
  return <Context.Provider value={value}>{children}</Context.Provider>;
}
export function useRecipes() { const value = useContext(Context); if (!value) throw new Error('RecipesProvider missing'); return value; }
