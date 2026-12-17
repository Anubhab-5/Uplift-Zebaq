import { useState } from 'react';
import { View } from 'react-native';
import { MessageCircle, Zap } from 'lucide-react-native';
import { colors, money, space } from '@/theme';
import { Badge, Card, ErrorState, IconTile, Loading, Notice, PageHeader, Progress, RowView, Screen, T, Toggle } from '@/components/ui';
import { api } from '@/lib/api';
import { useApi } from '@/lib/useApi';
import { useSession } from '@/lib/session';
import type { Automation } from '@/lib/types';

export default function Automations() {
  const { me } = useSession();
  const { data: items, error, loading, reload, setData } = useApi<Automation[]>('/gym/automations');
  const [msg, setMsg] = useState<string | null>(null);
  const gym = me?.gym;

  if (!items && loading) return <Loading />;
  if (!items) return <ErrorState message={error ?? 'Could not load'} onRetry={reload} />;
  const on = items.filter((a) => a.enabled).length;
  const sent = items.reduce((a, x) => a + x.sentThisMonth, 0);

  async function toggle(a: Automation, enabled: boolean) {
    setMsg(null);
    setData(items!.map((x) => (x.id === a.id ? { ...x, enabled } : x))); // instant feedback
    try {
      setData(await api<Automation[]>(`/gym/automations/${a.id}`, { method: 'PATCH', body: { enabled } }));
    } catch (e) {
      setMsg((e as Error).message);
      reload();
    }
  }

  return (
    <Screen>
      <PageHeader title="Automations" subtitle={`${on} running · staff don’t need to remember anything`} />

      <Card dark style={{ gap: space.md }}>
        <RowView gap={12}>
          <IconTile icon={MessageCircle} tone="green" />
          <View style={{ flex: 1 }}>
            <T size={15} weight="extrabold" color={colors.white}>
              {sent.toLocaleString('en-IN')} messages sent this month
            </T>
            <T size={12} color={colors.faint}>
              Official WhatsApp Business API
            </T>
          </View>
        </RowView>
        {gym ? (
          <>
            <RowView style={{ justifyContent: 'space-between' }}>
              <T size={12} color={colors.faint}>
                Credit used
              </T>
              <T size={12} weight="bold" color={colors.white}>
                {money(gym.whatsappUsed)} of {money(gym.whatsappCredit)} included
              </T>
            </RowView>
            <Progress value={gym.whatsappCredit ? gym.whatsappUsed / gym.whatsappCredit : 0} color={colors.lime} track={colors.ink3} />
          </>
        ) : null}
      </Card>

      {msg ? <Notice text={msg} /> : null}

      <View style={{ gap: 10 }}>
        {items.map((a) => (
          <Card key={a.id} style={{ gap: 10, opacity: a.enabled ? 1 : 0.65 }}>
            <RowView gap={12}>
              <IconTile icon={Zap} tone={a.tone} size={40} />
              <View style={{ flex: 1 }}>
                <T size={15} weight="bold">
                  {a.title}
                </T>
                <T size={12} color={colors.muted}>
                  {a.trigger}
                </T>
              </View>
              <Toggle value={a.enabled} onChange={(v) => toggle(a, v)} />
            </RowView>
            <RowView gap={8}>
              <Badge label={a.channel} tone="green" small />
              <T size={12} color={colors.muted}>
                {a.sentThisMonth} sent this month
              </T>
            </RowView>
          </Card>
        ))}
      </View>
    </Screen>
  );
}
