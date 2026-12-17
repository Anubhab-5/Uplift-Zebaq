import { useEffect, useState } from 'react';
import { Pressable, View } from 'react-native';
import { useRouter } from 'expo-router';
import { Flame, Plus, Upload, Zap } from 'lucide-react-native';
import { colors, money, radius, space } from '@/theme';
import { Avatar, Badge, Card, Chips, ErrorState, IconBtn, Loading, RowView, Screen, SearchBar, T } from '@/components/ui';
import { statusTone } from '@/data/mock';
import { useApi } from '@/lib/useApi';
import { useSession } from '@/lib/session';
import type { MemberCard, MemberStatus } from '@/lib/types';

type MembersPage = { counts: Record<MemberStatus, number>; total: number; members: MemberCard[] };

const FILTERS = ['All', 'Active', 'Due soon', 'Overdue', 'Expired', 'Frozen'] as const;

export default function Members() {
  const router = useRouter();
  const { me } = useSession();
  const [q, setQ] = useState('');
  const [debounced, setDebounced] = useState('');
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>('All');
  useEffect(() => {
    const t = setTimeout(() => setDebounced(q.trim()), 300);
    return () => clearTimeout(t);
  }, [q]);

  const params = new URLSearchParams();
  if (debounced) params.set('q', debounced);
  if (filter !== 'All') params.set('status', filter);
  const { data, error, loading, reload } = useApi<MembersPage>(`/gym/members?${params.toString()}`);
  const cur = me?.gym?.currency ?? 'INR';

  if (!data && loading) return <Loading />;
  if (!data) return <ErrorState message={error ?? 'Could not load'} onRetry={reload} />;
  const list = data.members;
  const count = (s: MemberStatus) => data.counts[s];

  return (
    <View style={{ flex: 1 }}>
      <Screen>
        <RowView style={{ justifyContent: 'space-between' }}>
          <View>
            <T size={26} weight="extrabold">
              Members
            </T>
            <T size={13} color={colors.muted}>
              {data.counts.Active + data.counts['Due soon']} active · {data.counts['Due soon']} due this week
            </T>
          </View>
          <IconBtn icon={Upload} onPress={() => router.push('/admin/add-member')} />
        </RowView>

        <RowView gap={10}>
          {[
            { label: 'Active', n: count('Active'), c: colors.green },
            { label: 'Due soon', n: count('Due soon'), c: colors.amber },
            { label: 'Overdue', n: count('Overdue'), c: colors.red },
          ].map((s) => (
            <Card key={s.label} style={{ flex: 1, paddingVertical: 12, gap: 2 }}>
              <RowView gap={6}>
                <View style={{ width: 8, height: 8, borderRadius: 4, backgroundColor: s.c }} />
                <T size={12} color={colors.muted} weight="semibold">
                  {s.label}
                </T>
              </RowView>
              <T size={22} weight="extrabold">
                {s.n}
              </T>
            </Card>
          ))}
        </RowView>

        <SearchBar value={q} onChangeText={setQ} placeholder="Search name or phone" />
        <Chips options={FILTERS} value={filter} onChange={setFilter} />

        <View style={{ gap: 10 }}>
          {list.map((m) => (
            <Card key={m.id} onPress={() => router.push({ pathname: '/admin/member/[id]', params: { id: String(m.id) } })} style={{ padding: 14 }}>
              <RowView gap={12}>
                <Avatar name={m.name} size={48} />
                <View style={{ flex: 1, gap: 3 }}>
                  <RowView style={{ justifyContent: 'space-between' }}>
                    <T size={15} weight="bold" numberOfLines={1} style={{ flex: 1 }}>
                      {m.name}
                    </T>
                    <Badge label={m.status} tone={statusTone[m.status]} small />
                  </RowView>
                  <T size={12} color={colors.muted}>
                    {m.plan} · until {m.expires}
                  </T>
                  <RowView gap={12} style={{ marginTop: 2 }}>
                    <RowView gap={4}>
                      <Flame size={13} color={(m.streak ?? 0) > 0 ? '#F97316' : colors.faint} />
                      <T size={12} weight="semibold" color={(m.streak ?? 0) > 0 ? colors.text : colors.faint}>
                        {m.streak ?? 0} day streak
                      </T>
                    </RowView>
                    {m.autopay ? (
                      <RowView gap={4}>
                        <Zap size={13} color={colors.violet} />
                        <T size={12} weight="semibold" color={colors.violet}>
                          AutoPay
                        </T>
                      </RowView>
                    ) : null}
                    {m.due > 0 ? (
                      <T size={12} weight="bold" color={colors.red}>
                        {money(m.due, cur)} due
                      </T>
                    ) : null}
                  </RowView>
                </View>
              </RowView>
            </Card>
          ))}
          {data.total > list.length ? (
            <T size={12} color={colors.muted} align="center">
              Showing {list.length} of {data.total}. Search to find others.
            </T>
          ) : null}
          {list.length === 0 ? (
            <T color={colors.muted} align="center" style={{ marginTop: space.xl }}>
              No members match.
            </T>
          ) : null}
        </View>
      </Screen>

      <Pressable
        onPress={() => router.push('/admin/add-member')}
        style={({ pressed }) => ({
          position: 'absolute',
          right: 20,
          bottom: 24,
          flexDirection: 'row',
          alignItems: 'center',
          gap: 8,
          backgroundColor: colors.lime,
          paddingHorizontal: 20,
          height: 56,
          borderRadius: radius.pill,
          opacity: pressed ? 0.85 : 1,
          shadowColor: '#000',
          shadowOpacity: 0.2,
          shadowRadius: 16,
          shadowOffset: { width: 0, height: 8 },
          elevation: 6,
        })}
      >
        <Plus size={20} color={colors.ink} strokeWidth={2.8} />
        <T size={15} weight="extrabold">
          Add member
        </T>
      </Pressable>
    </View>
  );
}
