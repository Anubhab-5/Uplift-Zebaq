import { Pressable, RefreshControl, ScrollView, View } from 'react-native';
import { useRouter } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Bell, CalendarClock, MessageCircle, QrCode, Receipt, Send, TrendingUp, UserPlus, Users, Zap } from 'lucide-react-native';
import { colors, compactMoney, MAX_WIDTH, money, radius, space } from '@/theme';
import {
  AreaChart,
  Avatar,
  Badge,
  BarChart,
  Button,
  Card,
  Delta,
  ErrorState,
  IconBtn,
  IconTile,
  ListRow,
  Loading,
  Progress,
  Ring,
  RowView,
  SectionTitle,
  StatCard,
  T,
} from '@/components/ui';
import { statusTone } from '@/data/mock';
import { useApi } from '@/lib/useApi';
import { useSession } from '@/lib/session';
import type { Dashboard as DashboardData } from '@/lib/types';

const MONTH_NAMES = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

function greeting() {
  const h = new Date().getHours();
  return h < 12 ? 'Good morning,' : h < 17 ? 'Good afternoon,' : 'Good evening,';
}

export default function Dashboard() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { me } = useSession();
  const { data: d, error, loading, reload } = useApi<DashboardData>('/gym/dashboard');

  if (!d && loading) return <Loading />;
  if (!d) return <ErrorState message={error ?? 'Could not load'} onRetry={reload} />;

  const cur = d.gym.currency;
  const firstName = (me?.role === 'super_admin' ? d.gym.ownerName : me?.name)?.split(' ')[0] || 'there';
  const monthName = MONTH_NAMES[new Date().getMonth()];

  return (
    <ScrollView
      style={{ flex: 1, backgroundColor: colors.bg }}
      contentContainerStyle={{ paddingBottom: 120 }}
      refreshControl={<RefreshControl refreshing={loading} onRefresh={reload} />}
      showsVerticalScrollIndicator={false}
    >
      <View style={{ width: '100%', maxWidth: MAX_WIDTH, alignSelf: 'center', paddingHorizontal: space.xl, gap: space.lg, paddingTop: insets.top + space.lg }}>
        {/* Greeting */}
        <RowView style={{ justifyContent: 'space-between' }}>
          <RowView gap={12}>
            <Avatar name={me?.name || d.gym.name} size={46} ring={colors.lime} />
            <View>
              <T size={13} color={colors.muted}>
                {greeting()}
              </T>
              <T size={20} weight="extrabold">
                {firstName} 👋
              </T>
            </View>
          </RowView>
          <IconBtn icon={Bell} badge={d.attention.length > 0} onPress={() => router.push('/admin/automations')} />
        </RowView>

        {d.gym.status === 'Trial' || d.gym.status === 'Past due' ? (
          <Card style={{ backgroundColor: d.gym.status === 'Trial' ? colors.violetSoft : colors.amberSoft, flexDirection: 'row', alignItems: 'center', gap: 10 }}>
            <Zap size={18} color={d.gym.status === 'Trial' ? colors.violet : '#B45309'} />
            <T size={13} weight="semibold" color={d.gym.status === 'Trial' ? colors.violet : '#B45309'} style={{ flex: 1 }}>
              {d.gym.status === 'Trial' ? 'You’re on the free trial. Pick a plan any time in Settings.' : 'Your Uplift payment is overdue. Please update billing in Settings.'}
            </T>
          </Card>
        ) : null}

        {/* Hero */}
        <View style={{ borderRadius: radius.xl, overflow: 'hidden', backgroundColor: colors.ink }}>
          <LinearGradient
            colors={['rgba(200,255,61,0.22)', 'rgba(124,92,255,0.12)', 'rgba(11,13,18,0)']}
            start={{ x: 1, y: 0 }}
            end={{ x: 0, y: 1 }}
            style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0 }}
          />
          <View style={{ padding: space.xl, gap: space.md }}>
            <View>
              <T size={13} weight="medium" color={colors.faint}>
                {d.gym.name} · Collected in {monthName}
              </T>
              <RowView gap={10} style={{ marginTop: 4 }} wrap>
                <T size={34} weight="extrabold" color={colors.white} style={{ letterSpacing: -1, lineHeight: 40 }}>
                  {money(d.collectedThisMonth, cur)}
                </T>
                <Delta value={d.collectedDelta} dark />
              </RowView>
              <T size={11} color={colors.faint}>
                vs the same days last month
              </T>
            </View>
            {/* Completed months only, so a half-finished month doesn't look like a drop. */}
            <AreaChart data={d.revenue.slice(0, -1).map((r) => r.total)} height={96} id="hero" />
            <T size={11} color={colors.faint}>
              Last {d.revenue.length - 1} full months
            </T>
            <RowView gap={12}>
              <View style={{ flex: 1, backgroundColor: 'rgba(255,255,255,0.06)', borderRadius: radius.md, padding: 12, gap: 2 }}>
                <T size={12} color={colors.faint}>
                  Due & overdue
                </T>
                <T size={17} weight="extrabold" color={colors.white}>
                  {compactMoney(d.dueThisWeek, cur)}
                </T>
                <T size={11} color={colors.lime} weight="semibold">
                  {d.dueCount} members · reminders on
                </T>
              </View>
              <View style={{ flex: 1, backgroundColor: 'rgba(255,255,255,0.06)', borderRadius: radius.md, padding: 12, flexDirection: 'row', alignItems: 'center', gap: 10 }}>
                <Ring value={d.renewalRate} size={52} stroke={7}>
                  <T size={12} weight="extrabold" color={colors.white}>
                    {Math.round(d.renewalRate * 100)}%
                  </T>
                </Ring>
                <View style={{ flex: 1 }}>
                  <T size={12} color={colors.faint}>
                    Renewal rate
                  </T>
                  <T size={11} color={colors.white} weight="semibold">
                    Last 90 days
                  </T>
                </View>
              </View>
            </RowView>
          </View>
        </View>

        {/* Quick actions */}
        <RowView style={{ justifyContent: 'space-between' }}>
          {[
            { icon: UserPlus, label: 'Add member', href: '/admin/add-member' as const },
            { icon: QrCode, label: 'Check-in', href: '/admin/checkin' as const },
            { icon: Receipt, label: 'Payments', href: '/admin/payments' as const },
            { icon: Send, label: 'Automate', href: '/admin/automations' as const },
          ].map(({ icon: Icon, label, href }) => (
            <Pressable key={label} onPress={() => router.push(href)} style={{ alignItems: 'center', gap: 6, flex: 1 }}>
              <View style={{ width: 58, height: 58, borderRadius: 20, backgroundColor: colors.card, alignItems: 'center', justifyContent: 'center', borderWidth: 1, borderColor: colors.line }}>
                <Icon size={24} color={colors.ink} strokeWidth={2.2} />
              </View>
              <T size={12} weight="semibold">
                {label}
              </T>
            </Pressable>
          ))}
        </RowView>

        {/* KPIs */}
        <RowView gap={12} wrap>
          <StatCard label="Active members" value={String(d.activeMembers)} icon={Users} tone="violet" />
          <StatCard label="Check-ins today" value={String(d.checkInsToday)} delta={d.checkInsDelta} icon={CalendarClock} tone="blue" />
        </RowView>
        <RowView gap={12} wrap>
          <StatCard label="New joins this month" value={String(d.newJoins)} icon={TrendingUp} tone="lime" />
          <StatCard label="WhatsApp sent this month" value={d.whatsapp.messages.toLocaleString('en-IN')} icon={MessageCircle} tone="green" />
        </RowView>

        {/* Check-ins chart */}
        <Card style={{ gap: space.md }}>
          <RowView style={{ justifyContent: 'space-between' }}>
            <T size={16} weight="extrabold">
              Check-ins, last 7 days
            </T>
            <Badge label={`${d.week.reduce((a, w) => a + w.count, 0)} total`} tone="lime" />
          </RowView>
          <BarChart data={d.week.map((w) => w.count)} labels={d.week.map((w) => w.label)} />
        </Card>

        {/* Needs attention */}
        <SectionTitle title="Needs attention" action="See all" onAction={() => router.push('/admin/members')} />
        <Card padded={false} style={{ paddingHorizontal: space.lg, paddingVertical: 4 }}>
          {d.attention.length === 0 ? (
            <T color={colors.muted} style={{ paddingVertical: 16 }} align="center">
              Nobody is due. Nice.
            </T>
          ) : (
            d.attention.map((m, i) => (
              <ListRow
                key={m.id}
                last={i === d.attention.length - 1}
                left={<Avatar name={m.name} size={40} />}
                title={m.name}
                subtitle={`${m.plan} · ${m.daysLeft < 0 ? 'expired' : 'expires'} ${m.expires}`}
                onPress={() => router.push({ pathname: '/admin/member/[id]', params: { id: String(m.id) } })}
                right={
                  <View style={{ alignItems: 'flex-end', gap: 4 }}>
                    <T size={14} weight="extrabold">
                      {money(m.due, cur)}
                    </T>
                    <Badge label={m.status} tone={statusTone[m.status]} small />
                  </View>
                }
              />
            ))
          )}
        </Card>

        {/* Autopilot */}
        <Card dark style={{ gap: space.md }}>
          <RowView gap={12}>
            <IconTile icon={Zap} tone="lime" />
            <View style={{ flex: 1 }}>
              <T size={16} weight="extrabold" color={colors.white}>
                Autopilot is running
              </T>
              <T size={12} color={colors.faint}>
                {d.automationsOn} automations active
              </T>
            </View>
          </RowView>
          <View style={{ gap: 6 }}>
            <RowView style={{ justifyContent: 'space-between' }}>
              <T size={12} color={colors.faint}>
                WhatsApp credit used
              </T>
              <T size={12} weight="bold" color={colors.white}>
                {money(d.whatsapp.used, 'INR')} / {money(d.whatsapp.credit, 'INR')}
              </T>
            </RowView>
            <Progress value={d.whatsapp.credit ? d.whatsapp.used / d.whatsapp.credit : 0} color={colors.lime} track={colors.ink3} />
          </View>
          <Button label="Manage automations" small onPress={() => router.push('/admin/automations')} />
        </Card>
      </View>
    </ScrollView>
  );
}
