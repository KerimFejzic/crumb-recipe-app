import { useTheme } from '@/hooks/use-theme';
export function useHeaderOptions() {
  const t = useTheme();
  return {
    headerStyle: { backgroundColor: t.background },
    headerTintColor: t.text,
    headerShadowVisible: false,
    contentStyle: { backgroundColor: t.background },
    headerBackButtonDisplayMode: 'minimal',
  } as const;
}
