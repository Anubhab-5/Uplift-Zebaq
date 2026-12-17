import { useState } from 'react';
import { View } from 'react-native';
import { Bot, Clapperboard, MessageCircle, RefreshCw, Sparkles, UserRound } from 'lucide-react-native';
import { colors, space } from '@/theme';
import { Badge, Button, Card, IconTile, ListRow, RowView, Screen, SectionTitle, Segmented, StatCard, T } from '@/components/ui';
import { editorQueue } from '@/data/mock';

const TABS = ['Social queue', 'Jobs'] as const;
const stageTone = { Editing: 'violet', 'AI draft ready': 'lime', 'Awaiting gym': 'amber', 'Raw uploaded': 'blue' } as const;

const jobs = [
  { name: 'Renewal reminders', runs: '12,480', failed: 4, last: '10:00 AM' },
  { name: 'AutoPay charges', runs: '3,210', failed: 29, last: '06:00 AM' },
  { name: 'Nightly owner summaries', runs: '214', failed: 0, last: 'Yesterday 9 PM' },
  { name: 'Instagram publishing', runs: '96', failed: 1, last: '7:00 PM' },
  { name: 'Win-back sequences', runs: '1,840', failed: 3, last: '11:00 AM' },
];

export default function Ops() {
  const [tab, setTab] = useState<(typeof TABS)[number]>('Social queue');
  return (
    <Screen dark>
      <T size={26} weight="extrabold" color={colors.white}>
        Operations
      </T>
      <Segmented options={TABS} value={tab} onChange={setTab} dark />

      {tab === 'Social queue' ? (
        <>
          <RowView gap={12} wrap>
            <StatCard dark label="Reels due this week" value="128" icon={Clapperboard} />
            <StatCard dark label="Made by AI first cut" value="71%" icon={Sparkles} />
          </RowView>
          <SectionTitle title="Editor queue" dark />
          <View style={{ gap: 10 }}>
            {editorQueue.map((e) => (
              <Card dark key={e.id} style={{ gap: 10 }}>
                <RowView style={{ justifyContent: 'space-between' }}>
                  <Badge label={e.stage} tone={stageTone[e.stage as keyof typeof stageTone]} small />
                  <T size={12} color={colors.faint}>
                    Due {e.due}
                  </T>
                </RowView>
                <View>
                  <T size={15} weight="bold" color={colors.white}>
                    {e.title}
                  </T>
                  <T size={12} color={colors.faint}>
                    {e.gym}
                  </T>
                </View>
                <RowView style={{ justifyContent: 'space-between' }}>
                  <RowView gap={6}>
                    {e.editor === 'AI' ? <Bot size={14} color={colors.lime} /> : <UserRound size={14} color={colors.faint} />}
                    <T size={12} color={colors.white} weight="semibold">
                      {e.editor === 'AI' ? 'AI editor' : e.editor}
                    </T>
                  </RowView>
                  <Button label={e.stage === 'AI draft ready' ? 'Review draft' : 'Open'} small variant={e.stage === 'AI draft ready' ? 'primary' : 'outlineDark'} />
                </RowView>
              </Card>
            ))}
          </View>
        </>
      ) : (
        <>
          <Card dark style={{ gap: 6 }}>
            <RowView gap={12}>
              <IconTile icon={MessageCircle} tone="green" />
              <View style={{ flex: 1 }}>
                <T size={15} weight="extrabold" color={colors.white}>
                  41,280 jobs ran today
                </T>
                <T size={12} color={colors.faint}>
                  37 failed · retries scheduled automatically
                </T>
              </View>
            </RowView>
          </Card>
          <Card dark padded={false} style={{ paddingHorizontal: space.lg, paddingVertical: 4 }}>
            {jobs.map((j, i) => (
              <ListRow
                key={j.name}
                dark
                last={i === jobs.length - 1}
                left={<IconTile icon={RefreshCw} tone="dark" size={36} />}
                title={j.name}
                subtitle={`${j.runs} runs · last ${j.last}`}
                right={<Badge label={j.failed ? `${j.failed} failed` : 'Healthy'} tone={j.failed > 10 ? 'red' : j.failed ? 'amber' : 'green'} small />}
              />
            ))}
          </Card>
          <Button label="Retry all failed jobs" icon={RefreshCw} variant="violet" full />
        </>
      )}
    </Screen>
  );
}
