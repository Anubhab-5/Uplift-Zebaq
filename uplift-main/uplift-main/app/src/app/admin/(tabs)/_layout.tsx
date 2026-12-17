import { Tabs } from 'expo-router';
import { LayoutDashboard, Settings, Sparkles, Users, Wallet } from 'lucide-react-native';
import { colors } from '@/theme';
import { tabIcon, tabScreenOptions } from '@/components/tabBar';

export default function AdminTabs() {
  const o = tabScreenOptions(colors.lime);
  return (
    <Tabs screenOptions={{ ...o, tabBarActiveTintColor: colors.lime }}>
      <Tabs.Screen name="index" options={{ title: 'Home', tabBarIcon: tabIcon(LayoutDashboard) }} />
      <Tabs.Screen name="members" options={{ title: 'Members', tabBarIcon: tabIcon(Users) }} />
      <Tabs.Screen name="payments" options={{ title: 'Money', tabBarIcon: tabIcon(Wallet) }} />
      <Tabs.Screen name="grow" options={{ title: 'Grow', tabBarIcon: tabIcon(Sparkles) }} />
      <Tabs.Screen name="settings" options={{ title: 'Settings', tabBarIcon: tabIcon(Settings) }} />
    </Tabs>
  );
}
