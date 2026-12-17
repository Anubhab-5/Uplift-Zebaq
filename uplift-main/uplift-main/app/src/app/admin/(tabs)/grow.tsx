import { View } from 'react-native';
import { useRouter } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { ArrowUpRight, Layers, Store, Zap } from 'lucide-react-native';
import { colors, compactMoney, radius, space } from '@/theme';
import { Badge, Card, IconTile, InstagramIcon, Progress, RowView, Screen, T } from '@/components/ui';
import { socialStats } from '@/data/mock';
import { useApi } from '@/lib/useApi';
import { useSession } from '@/lib/session';
import type { Automation, Plan, StorePage } from '@/lib/types';

export default function Grow() {
  const router = useRouter();
  const { me } = useSession();
  const cur = me?.gym?.currency ?? 'INR';
  const automations = useApi<Automation[]>('/gym/automations').data ?? [];
  const plans = useApi<Plan[]>('/gym/plans').data ?? [];
  const store = useApi<StorePage>('/gym/products').data;
  const activeAuto = automations.filter((a) => a.enabled).length;
  const popular = plans.find((p) => p.popular);

  return (
    <Screen>
      <View>
        <T size={26} weight="extrabold">
          Grow
        </T>
        <T size={13} color={colors.muted}>
          Automations, Instagram and your store
        </T>
      </View>

      {/* Social — hero card */}
      <Card padded={false} onPress={() => router.push('/admin/social')} style={{ overflow: 'hidden' }}>
        <LinearGradient
          colors={['#7C5CFF', '#E1306C', '#F77737']}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={{ padding: space.xl, gap: space.md, borderRadius: radius.lg }}
        >
          <RowView style={{ justifyContent: 'space-between' }}>
            <RowView gap={10}>
              <View style={{ width: 40, height: 40, borderRadius: 13, backgroundColor: 'rgba(255,255,255,0.2)', alignItems: 'center', justifyContent: 'center' }}>
                <InstagramIcon size={22} />
              </View>
              <View>
                <T size={16} weight="extrabold" color={colors.white}>
                  Social
                </T>
                <T size={12} color="rgba(255,255,255,0.8)">
                  @ironpulse.fitness · Social Plus
                </T>
              </View>
            </RowView>
            <ArrowUpRight size={22} color={colors.white} />
          </RowView>
          <RowView gap={24}>
            <View>
              <T size={24} weight="extrabold" color={colors.white}>
                {socialStats.followers.toLocaleString('en-IN')}
              </T>
              <T size={12} color="rgba(255,255,255,0.8)">
                followers · +{socialStats.followersDelta}%
              </T>
            </View>
            <View>
              <T size={24} weight="extrabold" color={colors.white}>
                {(socialStats.reach / 1000).toFixed(1)}k
              </T>
              <T size={12} color="rgba(255,255,255,0.8)">
                reach · +{socialStats.reachDelta}%
              </T>
            </View>
          </RowView>
          <View style={{ gap: 6 }}>
            <T size={12} color={colors.white} weight="semibold">
              {socialStats.reelsThisMonth} of {socialStats.reelsQuota} reels this month · 1 needs your approval
            </T>
            <Progress value={socialStats.reelsThisMonth / socialStats.reelsQuota} color={colors.white} track="rgba(255,255,255,0.25)" />
          </View>
        </LinearGradient>
      </Card>

      <Card onPress={() => router.push('/admin/automations')} style={{ gap: 12 }}>
        <RowView style={{ justifyContent: 'space-between' }}>
          <RowView gap={12}>
            <IconTile icon={Zap} tone="lime" size={44} />
            <View>
              <T size={16} weight="extrabold">
                Automations
              </T>
              <T size={12} color={colors.muted}>
                {activeAuto} of {automations.length} running on WhatsApp
              </T>
            </View>
          </RowView>
          <Badge label="Autopilot" tone="lime" />
        </RowView>
        <RowView gap={8} wrap>
          {automations.slice(0, 4).map((a) => (
            <Badge key={a.id} label={a.title} tone="neutral" small />
          ))}
        </RowView>
      </Card>

      <Card onPress={() => router.push('/admin/store')} style={{ gap: 12 }}>
        <RowView style={{ justifyContent: 'space-between' }}>
          <RowView gap={12}>
            <IconTile icon={Store} tone="amber" size={44} />
            <View>
              <T size={16} weight="extrabold">
                Gym store
              </T>
              <T size={12} color={colors.muted}>
                {store?.orders ?? 0} items sold · {store?.products.length ?? 0} products
              </T>
            </View>
          </RowView>
          <T size={18} weight="extrabold">
            {compactMoney(store?.sales ?? 0, cur)}
          </T>
        </RowView>
      </Card>

      <Card onPress={() => router.push('/admin/plans')} style={{ gap: 12 }}>
        <RowView style={{ justifyContent: 'space-between' }}>
          <RowView gap={12}>
            <IconTile icon={Layers} tone="violet" size={44} />
            <View>
              <T size={16} weight="extrabold">
                Plans & pricing
              </T>
              <T size={12} color={colors.muted}>
                {plans.length} plans{popular ? ` · ${popular.name} is most popular` : ''}
              </T>
            </View>
          </RowView>
          <ArrowUpRight size={20} color={colors.faint} />
        </RowView>
      </Card>
    </Screen>
  );
}
