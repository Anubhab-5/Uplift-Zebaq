import { View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Check, Clapperboard, Eye, Image as ImageIcon, Upload, X } from 'lucide-react-native';
import { colors, radius, space } from '@/theme';
import { Badge, Button, Card, IconTile, ListRow, PageHeader, RowView, Screen, SectionTitle, T } from '@/components/ui';
import { posts, socialStats } from '@/data/mock';

const stageTone = { Scheduled: 'blue', 'Needs approval': 'amber', Editing: 'violet', Posted: 'green' } as const;

export default function Social() {
  const approval = posts.find((p) => p.status === 'Needs approval');
  return (
    <Screen>
      <PageHeader title="Social" subtitle="@ironpulse.fitness · Social Plus" />

      <View style={{ borderRadius: radius.xl, overflow: 'hidden' }}>
        <LinearGradient colors={['#0B0D12', '#2B1D5C']} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={{ padding: space.xl, gap: space.md }}>
          <T size={16} weight="extrabold" color={colors.white}>
            Send us raw clips — we edit and post
          </T>
          <T size={13} color={colors.faint}>
            Shoot on your phone. AI makes the first cut, our editor polishes it, you approve, and it posts at the best time.
          </T>
          <Button label="Upload clips" icon={Upload} />
          <RowView gap={10}>
            {[
              { k: 'Uploaded', v: '1' },
              { k: 'Editing', v: '1' },
              { k: 'Approve', v: '1' },
              { k: 'Scheduled', v: '1' },
            ].map((s, i) => (
              <View key={s.k} style={{ flex: 1, alignItems: 'center', gap: 4 }}>
                <View
                  style={{
                    width: 30,
                    height: 30,
                    borderRadius: 15,
                    backgroundColor: i === 2 ? colors.lime : colors.ink3,
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <T size={12} weight="extrabold" color={i === 2 ? colors.ink : colors.white}>
                    {s.v}
                  </T>
                </View>
                <T size={11} color={colors.faint} weight="semibold">
                  {s.k}
                </T>
              </View>
            ))}
          </RowView>
        </LinearGradient>
      </View>

      {approval ? (
        <Card style={{ gap: 12, borderWidth: 1.5, borderColor: colors.amber }}>
          <RowView style={{ justifyContent: 'space-between' }}>
            <Badge label="Needs your approval" tone="amber" />
            <T size={12} color={colors.muted}>
              Posts {approval.date}
            </T>
          </RowView>
          <RowView gap={12}>
            <LinearGradient
              colors={['#7C5CFF', '#E1306C']}
              style={{ width: 72, height: 96, borderRadius: 14, alignItems: 'center', justifyContent: 'center' }}
            >
              <ImageIcon size={26} color={colors.white} />
            </LinearGradient>
            <View style={{ flex: 1, gap: 4 }}>
              <T size={15} weight="bold">
                {approval.title}
              </T>
              <T size={12} color={colors.muted} numberOfLines={3}>
                “New year, new you 💪 Join for 3 months, get 1 free. Offer ends 31 Dec. #IronPulse #MumbaiFitness”
              </T>
            </View>
          </RowView>
          <RowView gap={10}>
            <Button label="Approve" icon={Check} small variant="dark" />
            <Button label="Ask for changes" icon={X} small variant="outline" />
          </RowView>
        </Card>
      ) : null}

      <RowView gap={12}>
        <Card style={{ flex: 1, gap: 4 }}>
          <T size={22} weight="extrabold">
            {socialStats.followers.toLocaleString('en-IN')}
          </T>
          <T size={12} color={colors.muted}>
            Followers · +{socialStats.followersDelta}%
          </T>
        </Card>
        <Card style={{ flex: 1, gap: 4 }}>
          <T size={22} weight="extrabold">
            {(socialStats.reach / 1000).toFixed(1)}k
          </T>
          <T size={12} color={colors.muted}>
            Reach · +{socialStats.reachDelta}%
          </T>
        </Card>
      </RowView>

      <SectionTitle title="Content calendar" />
      <Card padded={false} style={{ paddingHorizontal: space.lg, paddingVertical: 4 }}>
        {posts.map((p, i) => (
          <ListRow
            key={p.id}
            last={i === posts.length - 1}
            left={<IconTile icon={p.type === 'Reel' ? Clapperboard : ImageIcon} tone={p.type === 'Reel' ? 'violet' : 'blue'} size={38} />}
            title={p.title}
            subtitle={`${p.type} · ${p.date}`}
            right={
              p.views ? (
                <RowView gap={4}>
                  <Eye size={13} color={colors.muted} />
                  <T size={12} weight="bold">
                    {(p.views / 1000).toFixed(1)}k
                  </T>
                </RowView>
              ) : (
                <Badge label={p.status} tone={stageTone[p.status]} small />
              )
            }
          />
        ))}
      </Card>
    </Screen>
  );
}
