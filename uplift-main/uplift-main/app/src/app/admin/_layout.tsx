import { Pressable, View } from 'react-native';
import { Redirect, Stack, useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { ArrowLeft, Eye } from 'lucide-react-native';
import { colors } from '@/theme';
import { Loading, T } from '@/components/ui';
import { useSession } from '@/lib/session';

export default function AdminLayout() {
  const { ready, me, actingGym, actAsGym } = useSession();
  const router = useRouter();
  const insets = useSafeAreaInsets();
  if (!ready) return <Loading />;
  if (!me) return <Redirect href="/login" />;
  if (me.role === 'super_admin' && !actingGym) return <Redirect href="/super" />;
  if (me.role === 'owner' && me.needsGym) return <Redirect href="/onboarding" />;
  if (me.role === 'member') return <Redirect href="/login" />;

  return (
    <View style={{ flex: 1 }}>
      {actingGym ? (
        <View style={{ backgroundColor: colors.violet, paddingTop: insets.top + 6, paddingBottom: 8, paddingHorizontal: 16, flexDirection: 'row', alignItems: 'center', gap: 8 }}>
          <Eye size={16} color={colors.white} />
          <T size={13} weight="bold" color={colors.white} style={{ flex: 1 }} numberOfLines={1}>
            Viewing as {actingGym.name}
          </T>
          <Pressable
            onPress={() => {
              actAsGym(null);
              router.replace('/super');
            }}
            style={{ flexDirection: 'row', alignItems: 'center', gap: 4, backgroundColor: 'rgba(255,255,255,0.2)', borderRadius: 99, paddingHorizontal: 10, paddingVertical: 4 }}
          >
            <ArrowLeft size={14} color={colors.white} />
            <T size={12} weight="bold" color={colors.white}>
              Back to HQ
            </T>
          </Pressable>
        </View>
      ) : null}
      <Stack screenOptions={{ headerShown: false, contentStyle: { backgroundColor: colors.bg } }} />
    </View>
  );
}
