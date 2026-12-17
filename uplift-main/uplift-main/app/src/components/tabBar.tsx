import { View } from 'react-native';
import type { LucideIcon } from 'lucide-react-native';
import { colors, fonts } from '@/theme';

/** Shared look for the bottom tab bar in both panels. */
export function tabScreenOptions(accent: string = colors.lime) {
  return {
    headerShown: false,
    tabBarActiveTintColor: accent === colors.lime ? colors.ink : colors.white,
    tabBarInactiveTintColor: colors.faint,
    tabBarLabelStyle: { fontFamily: fonts.semibold, fontSize: 11, marginTop: 2 },
    tabBarStyle: {
      backgroundColor: colors.ink,
      borderTopWidth: 0,
      height: 78,
      paddingTop: 10,
      paddingBottom: 14,
    },
    sceneStyle: { backgroundColor: colors.bg },
  } as const;
}

export function tabIcon(Icon: LucideIcon, accent: string = colors.lime) {
  return ({ focused }: { focused: boolean }) => (
    <View
      style={{
        width: 48,
        height: 30,
        borderRadius: 15,
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: focused ? accent : 'transparent',
      }}
    >
      <Icon size={20} color={focused ? (accent === colors.lime ? colors.ink : colors.white) : colors.faint} strokeWidth={2.3} />
    </View>
  );
}
