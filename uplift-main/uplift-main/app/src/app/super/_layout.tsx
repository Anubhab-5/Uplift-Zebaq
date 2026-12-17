import { Redirect, Stack } from 'expo-router';
import { colors } from '@/theme';
import { Loading } from '@/components/ui';
import { useSession } from '@/lib/session';

export default function SuperLayout() {
  const { ready, me } = useSession();
  if (!ready) return <Loading dark />;
  if (!me || me.role !== 'super_admin') return <Redirect href="/login" />;
  return <Stack screenOptions={{ headerShown: false, contentStyle: { backgroundColor: colors.ink } }} />;
}
