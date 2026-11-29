import { Tabs } from 'expo-router';
import { Text } from 'react-native';
import { useTheme } from '@/hooks/use-theme';

export default function TabLayout() {
  const theme = useTheme();
  return (
    <Tabs screenOptions={{ headerStyle: { backgroundColor: theme.background }, headerTintColor: theme.text,
      tabBarStyle: { backgroundColor: theme.background, borderTopColor: theme.border },
      tabBarActiveTintColor: theme.primary, tabBarInactiveTintColor: theme.muted,
      sceneStyle: { backgroundColor: theme.background } }}>
      <Tabs.Screen name="index" options={{ title: 'Crumb', tabBarLabel: 'Home', tabBarIcon: ({ color }) => <Text style={{ color, fontSize: 23 }}>⌂</Text> }} />
      <Tabs.Screen name="saved" options={{ title: 'Saved Recipes', tabBarLabel: 'Saved', tabBarIcon: ({ color }) => <Text style={{ color, fontSize: 23 }}>♡</Text> }} />
    </Tabs>
  );
}
