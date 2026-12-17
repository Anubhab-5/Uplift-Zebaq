import { Tabs } from 'expo-router';
import { Building2, ChartColumn, Gauge, Settings, Workflow } from 'lucide-react-native';
import { colors } from '@/theme';
import { tabIcon, tabScreenOptions } from '@/components/tabBar';

export default function SuperTabs() {
  const o = tabScreenOptions(colors.violet);
  return (
    <Tabs
      screenOptions={{
        ...o,
        tabBarActiveTintColor: colors.white,
        tabBarStyle: { ...o.tabBarStyle, backgroundColor: colors.ink2, borderTopWidth: 1, borderTopColor: colors.inkLine },
        sceneStyle: { backgroundColor: colors.ink },
      }}
    >
      <Tabs.Screen name="index" options={{ title: 'Overview', tabBarIcon: tabIcon(Gauge, colors.violet) }} />
      <Tabs.Screen name="gyms" options={{ title: 'Gyms', tabBarIcon: tabIcon(Building2, colors.violet) }} />
      <Tabs.Screen name="revenue" options={{ title: 'Revenue', tabBarIcon: tabIcon(ChartColumn, colors.violet) }} />
      <Tabs.Screen name="ops" options={{ title: 'Ops', tabBarIcon: tabIcon(Workflow, colors.violet) }} />
      <Tabs.Screen name="settings" options={{ title: 'Settings', tabBarIcon: tabIcon(Settings, colors.violet) }} />
    </Tabs>
  );
}
