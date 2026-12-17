import { useState } from 'react';
import { View } from 'react-native';
import { Redirect, useRouter } from 'expo-router';
import { ArrowRight, Sparkles } from 'lucide-react-native';
import { colors, space } from '@/theme';
import { Button, Card, Field, Loading, Notice, RowView, Screen, Segmented, T } from '@/components/ui';
import { Logo } from '@/components/Logo';
import { api } from '@/lib/api';
import { useSession } from '@/lib/session';
import type { Me } from '@/lib/types';

const COUNTRIES = ['India', 'UAE'] as const;

/** First-run setup for a new gym owner: creates the gym with starter plans and automations. */
export default function Onboarding() {
  const { ready, me, refresh, signOut } = useSession();
  const router = useRouter();
  const [gymName, setGymName] = useState('');
  const [ownerName, setOwnerName] = useState('');
  const [city, setCity] = useState('');
  const [country, setCountry] = useState<(typeof COUNTRIES)[number]>('India');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  if (!ready) return <Loading />;
  if (!me) return <Redirect href="/login" />;
  if (!me.needsGym) return <Redirect href="/" />;

  async function create() {
    setBusy(true);
    setError(null);
    try {
      await api<Me>('/auth/gym', { method: 'POST', body: { gymName, ownerName, city, country } });
      await refresh();
      router.replace('/admin');
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setBusy(false);
    }
  }

  return (
    <Screen>
      <Logo dark={false} />
      <View style={{ gap: 6, marginTop: space.md }}>
        <RowView gap={6}>
          <Sparkles size={16} color={colors.violet} />
          <T size={13} weight="bold" color={colors.violet}>
            14-day free trial · no card needed
          </T>
        </RowView>
        <T size={28} weight="extrabold" style={{ lineHeight: 34 }}>
          Set up your gym
        </T>
        <T color={colors.muted}>We’ll add starter plans and switch on WhatsApp reminders for you. You can change everything later.</T>
      </View>
      <Card style={{ gap: space.md }}>
        <Field label="Gym name" value={gymName} onChangeText={setGymName} placeholder="e.g. Iron Pulse Fitness" />
        <Field label="Your name" value={ownerName} onChangeText={setOwnerName} placeholder="e.g. Rahul Mehta" />
        <Field label="City" value={city} onChangeText={setCity} placeholder="e.g. Mumbai or Dubai" />
        <View style={{ gap: 6 }}>
          <T size={13} weight="semibold" color={colors.muted}>
            Country
          </T>
          <Segmented options={COUNTRIES} value={country} onChange={setCountry} />
        </View>
      </Card>
      {error ? <Notice text={error} /> : null}
      <Button label={busy ? 'Creating…' : 'Create my gym'} icon={ArrowRight} full onPress={create} />
      <Button label="Use a different number" variant="ghost" full onPress={() => void signOut().then(() => router.replace('/login'))} />
    </Screen>
  );
}
