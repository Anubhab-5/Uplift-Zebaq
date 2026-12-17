import { useState } from 'react';
import { ActivityIndicator } from 'react-native';
import { Pressable, ScrollView, StyleSheet, TextInput, View } from 'react-native';
import { Redirect, useRouter } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { ArrowLeft, ArrowRight, Building2, Crown, KeyRound, Mail, Phone, ShieldCheck, Sparkles, UserRound, Zap } from 'lucide-react-native';
import { colors, fonts, radius, space } from '@/theme';
import { Button, Notice, RowView, Segmented, T } from '@/components/ui';
import { api } from '@/lib/api';
import { homeFor } from '@/lib/routes';
import { useSession } from '@/lib/session';
import type { Me } from '@/lib/types';
import { Logo } from '@/components/Logo';

const CODES = ['+91 India', '+971 UAE'] as const;

export default function Login() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { ready, me, signIn } = useSession();
  const [code, setCode] = useState<(typeof CODES)[number]>('+91 India');
  const [phone, setPhone] = useState('');
  const [otp, setOtp] = useState('');
  const [step, setStep] = useState<'phone' | 'code'>('phone');
  const [devCode, setDevCode] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  if (ready && me) return <Redirect href={homeFor(me)} />;

  const fullPhone = (raw = phone) => (raw.startsWith('+') ? raw : code.split(' ')[0] + raw).replace(/[\s-]/g, '');

  async function requestCode(p = fullPhone()) {
    setBusy(true);
    setError(null);
    try {
      const r = await api<{ sent: boolean; devCode?: string }>('/auth/otp/request', { method: 'POST', body: { phone: p } });
      setDevCode(r.devCode ?? null);
      if (r.devCode) setOtp(r.devCode);
      setStep('code');
      return r.devCode;
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setBusy(false);
    }
  }

  async function verify(p = fullPhone(), c = otp) {
    setBusy(true);
    setError(null);
    try {
      const r = await api<{ token: string; user: Me }>('/auth/otp/verify', { method: 'POST', body: { phone: p, code: c } });
      await signIn(r.token, r.user);
      router.replace(homeFor(r.user));
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setBusy(false);
    }
  }

  // Demo shortcut: signs in a seeded account through the real OTP flow.
  async function demo(p: string) {
    const c = await requestCode(p);
    if (c) await verify(p, c);
  }

  return (
    <ScrollView style={{ flex: 1, backgroundColor: colors.ink }} contentContainerStyle={{ flexGrow: 1 }}>
      <LinearGradient
        colors={['rgba(200,255,61,0.28)', 'rgba(124,92,255,0.18)', 'rgba(11,13,18,0)']}
        start={{ x: 0.1, y: 0 }}
        end={{ x: 0.9, y: 0.6 }}
        style={StyleSheet.absoluteFill}
      />
      <View style={[styles.col, { paddingTop: insets.top + space.xl, paddingBottom: insets.bottom + space.xxl }]}>
        <Logo />

        <View style={{ marginTop: 44, gap: 12 }}>
          <View style={styles.kicker}>
            <Sparkles size={14} color={colors.lime} />
            <T size={12} weight="bold" color={colors.lime}>
              Gym management on autopilot
            </T>
          </View>
          <T size={38} weight="extrabold" color={colors.white} style={{ lineHeight: 44, letterSpacing: -1 }}>
            Run your gym.{'\n'}
            <T size={38} weight="extrabold" color={colors.lime} style={{ lineHeight: 44 }}>
              Uplift does the rest.
            </T>
          </T>
          <T size={15} color={colors.faint}>
            Members, payments, WhatsApp reminders, Instagram and your own store — all in one app.
          </T>
        </View>

        <RowView gap={10} style={{ marginTop: 24 }} wrap>
          {[
            { icon: Zap, label: 'Auto reminders' },
            { icon: ShieldCheck, label: 'AutoPay dues' },
            { icon: Building2, label: 'Multi-branch' },
          ].map(({ icon: Icon, label }) => (
            <View key={label} style={styles.pill}>
              <Icon size={14} color={colors.white} />
              <T size={12} weight="semibold" color={colors.white}>
                {label}
              </T>
            </View>
          ))}
        </RowView>

        <View style={styles.panel}>
          {step === 'phone' ? (
            <>
              <T size={18} weight="extrabold" color={colors.white}>
                Sign in or create your gym
              </T>
              <Segmented options={CODES} value={code} onChange={setCode} dark />
              <View style={styles.phone}>
                <Phone size={18} color={colors.faint} />
                <T size={15} weight="semibold" color={colors.white}>
                  {code.split(' ')[0]}
                </T>
                <TextInput
                  value={phone}
                  onChangeText={setPhone}
                  placeholder="Mobile number"
                  placeholderTextColor={colors.faint}
                  keyboardType="phone-pad"
                  style={styles.phoneInput}
                  onSubmitEditing={() => requestCode()}
                />
              </View>
              {error ? <Notice text={error} /> : null}
              <Button label={busy ? 'Sending…' : 'Send OTP on WhatsApp'} icon={ArrowRight} full onPress={() => requestCode()} />
              <RowView gap={10}>
                <Pressable style={styles.alt} onPress={() => setError('Google sign-in is coming soon — use your mobile number for now.')}>
                  <T size={16} weight="extrabold" color={colors.white}>
                    G
                  </T>
                  <T size={14} weight="semibold" color={colors.white}>
                    Google
                  </T>
                </Pressable>
                <Pressable style={styles.alt} onPress={() => setError('Email sign-in is coming soon — use your mobile number for now.')}>
                  <Mail size={17} color={colors.white} />
                  <T size={14} weight="semibold" color={colors.white}>
                    Email
                  </T>
                </Pressable>
              </RowView>
            </>
          ) : (
            <>
              <Pressable onPress={() => setStep('phone')} style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
                <ArrowLeft size={16} color={colors.faint} />
                <T size={13} color={colors.faint} weight="semibold">
                  Change number
                </T>
              </Pressable>
              <T size={18} weight="extrabold" color={colors.white}>
                Enter the 6-digit code
              </T>
              <T size={13} color={colors.faint}>
                Sent on WhatsApp to {fullPhone()}
              </T>
              <View style={styles.phone}>
                <KeyRound size={18} color={colors.faint} />
                <TextInput
                  value={otp}
                  onChangeText={(t) => setOtp(t.replace(/\D/g, '').slice(0, 6))}
                  placeholder="••••••"
                  placeholderTextColor={colors.faint}
                  keyboardType="number-pad"
                  style={[styles.phoneInput, { letterSpacing: 6, fontSize: 20 }]}
                  onSubmitEditing={() => verify()}
                />
              </View>
              {devCode ? <Notice tone="lime" text={`Dev mode: WhatsApp isn't connected yet, so your code is ${devCode}.`} /> : null}
              {error ? <Notice text={error} /> : null}
              <Button label={busy ? 'Checking…' : 'Verify and continue'} icon={ArrowRight} full onPress={() => verify()} />
            </>
          )}
          {busy ? <ActivityIndicator color={colors.lime} /> : null}
        </View>

        <View style={{ gap: 10, marginTop: 8 }}>
          <T size={12} weight="bold" color={colors.faint} style={{ letterSpacing: 1 }}>
            DEMO — ENTER AS
          </T>
          <RoleCard
            icon={Building2}
            title="Gym owner (Admin)"
            subtitle="Iron Pulse Fitness · Mumbai"
            accent={colors.lime}
            onPress={() => demo('+919000000001')}
          />
          <RoleCard
            icon={Crown}
            title="Uplift super admin"
            subtitle="All gyms, revenue, operations"
            accent={colors.violet}
            onPress={() => demo('+910000000001')}
          />
          <RoleCard icon={UserRound} title="Front desk staff" subtitle="Iron Pulse · no access to accounts" accent={colors.blue} onPress={() => demo('+919000009001')} />
        </View>
      </View>
    </ScrollView>
  );
}

function RoleCard({ icon: Icon, title, subtitle, accent, onPress }: { icon: typeof Crown; title: string; subtitle: string; accent: string; onPress: () => void }) {
  return (
    <Pressable onPress={onPress} style={({ pressed }) => [styles.role, pressed && { opacity: 0.8 }]}>
      <View style={[styles.roleIcon, { backgroundColor: accent }]}>
        <Icon size={20} color={accent === colors.lime ? colors.ink : colors.white} strokeWidth={2.4} />
      </View>
      <View style={{ flex: 1 }}>
        <T size={15} weight="bold" color={colors.white}>
          {title}
        </T>
        <T size={12} color={colors.faint}>
          {subtitle}
        </T>
      </View>
      <ArrowRight size={18} color={colors.faint} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  col: { width: '100%', maxWidth: 480, alignSelf: 'center', paddingHorizontal: space.xl, gap: space.lg, flexGrow: 1 },
  kicker: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    alignSelf: 'flex-start',
    backgroundColor: 'rgba(200,255,61,0.12)',
    borderRadius: radius.pill,
    paddingHorizontal: 12,
    paddingVertical: 6,
  },
  pill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: 'rgba(255,255,255,0.08)',
    borderRadius: radius.pill,
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  panel: {
    marginTop: 12,
    backgroundColor: 'rgba(21,24,33,0.92)',
    borderRadius: radius.xl,
    borderWidth: 1,
    borderColor: colors.inkLine,
    padding: space.xl,
    gap: space.md,
  },
  phone: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    backgroundColor: colors.ink3,
    borderRadius: radius.md,
    paddingHorizontal: 14,
    height: 52,
  },
  phoneInput: { flex: 1, fontFamily: fonts.semibold, fontSize: 15, color: colors.white, outlineStyle: 'none' } as object,
  alt: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    height: 48,
    borderRadius: radius.pill,
    borderWidth: 1,
    borderColor: colors.inkLine,
  },
  role: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    padding: 14,
    borderRadius: radius.lg,
    backgroundColor: colors.ink2,
    borderWidth: 1,
    borderColor: colors.inkLine,
  },
  roleIcon: { width: 42, height: 42, borderRadius: 14, alignItems: 'center', justifyContent: 'center' },
});

