import React from 'react';
import {
  ActivityIndicator,
  Pressable,
  ScrollView,
  StyleProp,
  StyleSheet,
  Text,
  TextInput,
  TextStyle,
  View,
  ViewStyle,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import Svg, { Circle, Defs, LinearGradient as SvgGradient, Path, Rect, Stop } from 'react-native-svg';
import { ArrowDownRight, ArrowUpRight, ChevronLeft, ChevronRight, Search, type LucideIcon } from 'lucide-react-native';
import { colors, fonts, MAX_WIDTH, radius, shadow, space, Tone, toneColors } from '@/theme';

/* ---------- Text ---------- */

type Weight = keyof typeof fonts;
export function T({
  children,
  size = 15,
  weight = 'regular',
  color = colors.text,
  style,
  numberOfLines,
  align,
}: {
  children: React.ReactNode;
  size?: number;
  weight?: Weight;
  color?: string;
  style?: StyleProp<TextStyle>;
  numberOfLines?: number;
  align?: TextStyle['textAlign'];
}) {
  return (
    <Text
      numberOfLines={numberOfLines}
      style={[{ fontFamily: fonts[weight], fontSize: size, color, lineHeight: Math.round(size * 1.35), textAlign: align }, style]}
    >
      {children}
    </Text>
  );
}

/* ---------- Layout ---------- */

export function Screen({
  children,
  dark,
  padTop = true,
  contentStyle,
}: {
  children: React.ReactNode;
  dark?: boolean;
  padTop?: boolean;
  contentStyle?: StyleProp<ViewStyle>;
}) {
  const insets = useSafeAreaInsets();
  return (
    <ScrollView
      style={{ flex: 1, backgroundColor: dark ? colors.ink : colors.bg }}
      contentContainerStyle={{ paddingBottom: 120 + insets.bottom }}
      showsVerticalScrollIndicator={false}
    >
      <View style={[styles.column, { paddingTop: padTop ? insets.top + space.lg : 0 }, contentStyle]}>{children}</View>
    </ScrollView>
  );
}

export function Column({ children, style }: { children: React.ReactNode; style?: StyleProp<ViewStyle> }) {
  return <View style={[styles.column, style]}>{children}</View>;
}

export function Stack({ gap = space.md, children, style }: { gap?: number; children: React.ReactNode; style?: StyleProp<ViewStyle> }) {
  return <View style={[{ gap }, style]}>{children}</View>;
}

export function RowView({
  gap = space.sm,
  children,
  style,
  wrap,
}: {
  gap?: number;
  children: React.ReactNode;
  style?: StyleProp<ViewStyle>;
  wrap?: boolean;
}) {
  return <View style={[{ flexDirection: 'row', alignItems: 'center', gap, flexWrap: wrap ? 'wrap' : 'nowrap' }, style]}>{children}</View>;
}

/** Header for pushed (stack) screens: back arrow, title, optional right slot. */
export function PageHeader({ title, subtitle, right, dark }: { title: string; subtitle?: string; right?: React.ReactNode; dark?: boolean }) {
  const router = useRouter();
  return (
    <RowView style={{ marginBottom: space.lg, gap: space.md }}>
      <IconBtn icon={ChevronLeft} onPress={() => (router.canGoBack() ? router.back() : router.replace('/'))} dark={dark} />
      <View style={{ flex: 1 }}>
        <T size={20} weight="extrabold" color={dark ? colors.white : colors.text} numberOfLines={1}>
          {title}
        </T>
        {subtitle ? (
          <T size={13} color={dark ? colors.faint : colors.muted} numberOfLines={1}>
            {subtitle}
          </T>
        ) : null}
      </View>
      {right}
    </RowView>
  );
}

/* ---------- Surfaces ---------- */

export function Card({
  children,
  style,
  dark,
  onPress,
  padded = true,
}: {
  children: React.ReactNode;
  style?: StyleProp<ViewStyle>;
  dark?: boolean;
  onPress?: () => void;
  padded?: boolean;
}) {
  const base = [styles.card, dark && styles.cardDark, padded && { padding: space.lg }, style];
  if (!onPress) return <View style={base}>{children}</View>;
  return (
    <Pressable onPress={onPress} style={({ pressed }) => [base, pressed && { opacity: 0.85, transform: [{ scale: 0.99 }] }]}>
      {children}
    </Pressable>
  );
}

export function Badge({ label, tone = 'neutral', small }: { label: string; tone?: Tone; small?: boolean }) {
  const t = toneColors[tone];
  return (
    <View style={{ backgroundColor: t.bg, borderRadius: radius.pill, paddingHorizontal: small ? 8 : 10, paddingVertical: small ? 2 : 4, alignSelf: 'flex-start' }}>
      <T size={small ? 11 : 12} weight="semibold" color={t.fg}>
        {label}
      </T>
    </View>
  );
}

const AVATAR_COLORS = ['#7C5CFF', '#3B82F6', '#F97316', '#10B981', '#EC4899', '#0EA5E9', '#8B5CF6', '#14B8A6'];
export function Avatar({ name, size = 44, ring }: { name: string; size?: number; ring?: string }) {
  const initials = name
    .split(' ')
    .map((p) => p[0])
    .slice(0, 2)
    .join('')
    .toUpperCase();
  const c = AVATAR_COLORS[[...name].reduce((a, ch) => a + ch.charCodeAt(0), 0) % AVATAR_COLORS.length];
  return (
    <View
      style={{
        width: size,
        height: size,
        borderRadius: size / 2,
        backgroundColor: c,
        alignItems: 'center',
        justifyContent: 'center',
        borderWidth: ring ? 2 : 0,
        borderColor: ring,
      }}
    >
      <T size={size * 0.36} weight="bold" color={colors.white}>
        {initials}
      </T>
    </View>
  );
}

export function IconTile({ icon: Icon, tone = 'neutral', size = 40 }: { icon: LucideIcon; tone?: Tone; size?: number }) {
  const t = toneColors[tone];
  return (
    <View style={{ width: size, height: size, borderRadius: size * 0.32, backgroundColor: t.bg, alignItems: 'center', justifyContent: 'center' }}>
      <Icon size={size * 0.5} color={t.fg} strokeWidth={2.2} />
    </View>
  );
}

/* ---------- Controls ---------- */

type BtnVariant = 'primary' | 'dark' | 'outline' | 'outlineDark' | 'ghost' | 'violet';
export function Button({
  label,
  onPress,
  variant = 'primary',
  icon: Icon,
  full,
  small,
  style,
}: {
  label: string;
  onPress?: () => void;
  variant?: BtnVariant;
  icon?: LucideIcon;
  full?: boolean;
  small?: boolean;
  style?: StyleProp<ViewStyle>;
}) {
  const v = {
    primary: { bg: colors.lime, fg: colors.ink, border: colors.lime },
    dark: { bg: colors.ink, fg: colors.white, border: colors.ink },
    violet: { bg: colors.violet, fg: colors.white, border: colors.violet },
    outline: { bg: 'transparent', fg: colors.text, border: colors.line },
    outlineDark: { bg: 'transparent', fg: colors.white, border: colors.inkLine },
    ghost: { bg: 'transparent', fg: colors.text, border: 'transparent' },
  }[variant];
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        {
          backgroundColor: v.bg,
          borderColor: v.border,
          borderWidth: 1.5,
          borderRadius: radius.pill,
          paddingVertical: small ? 8 : 14,
          paddingHorizontal: small ? 14 : 20,
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 8,
          alignSelf: full ? 'stretch' : 'flex-start',
          opacity: pressed ? 0.85 : 1,
        },
        style,
      ]}
    >
      {Icon ? <Icon size={small ? 15 : 18} color={v.fg} strokeWidth={2.4} /> : null}
      <T size={small ? 13 : 15} weight="bold" color={v.fg}>
        {label}
      </T>
    </Pressable>
  );
}

export function IconBtn({ icon: Icon, onPress, dark, badge }: { icon: LucideIcon; onPress?: () => void; dark?: boolean; badge?: boolean }) {
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        {
          width: 42,
          height: 42,
          borderRadius: 21,
          backgroundColor: dark ? colors.ink3 : colors.card,
          alignItems: 'center',
          justifyContent: 'center',
          borderWidth: 1,
          borderColor: dark ? colors.inkLine : colors.line,
          opacity: pressed ? 0.7 : 1,
        },
      ]}
    >
      <Icon size={20} color={dark ? colors.white : colors.text} strokeWidth={2.2} />
      {badge ? <View style={styles.dot} /> : null}
    </Pressable>
  );
}

export function SearchBar({
  value,
  onChangeText,
  placeholder = 'Search',
  dark,
}: {
  value: string;
  onChangeText: (s: string) => void;
  placeholder?: string;
  dark?: boolean;
}) {
  return (
    <View style={[styles.search, dark && { backgroundColor: colors.ink2, borderColor: colors.inkLine }]}>
      <Search size={18} color={colors.faint} />
      <TextInput
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor={colors.faint}
        style={{ flex: 1, fontFamily: fonts.medium, fontSize: 15, color: dark ? colors.white : colors.text, paddingVertical: 0, outlineStyle: 'none' } as unknown as TextStyle}
      />
    </View>
  );
}

export function Field({
  label,
  value,
  onChangeText,
  placeholder,
  keyboardType,
}: {
  label: string;
  value: string;
  onChangeText: (s: string) => void;
  placeholder?: string;
  keyboardType?: 'default' | 'phone-pad' | 'email-address' | 'numeric';
}) {
  return (
    <View style={{ gap: 6 }}>
      <T size={13} weight="semibold" color={colors.muted}>
        {label}
      </T>
      <TextInput
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor={colors.faint}
        keyboardType={keyboardType}
        style={styles.input}
      />
    </View>
  );
}

export function Segmented<T extends string>({
  options,
  value,
  onChange,
  dark,
}: {
  options: readonly T[];
  value: T;
  onChange: (v: T) => void;
  dark?: boolean;
}) {
  return (
    <View style={[styles.segment, dark && { backgroundColor: colors.ink3 }]}>
      {options.map((o) => {
        const active = o === value;
        return (
          <Pressable
            key={o}
            onPress={() => onChange(o)}
            style={[styles.segmentItem, active && { backgroundColor: dark ? colors.lime : colors.ink }]}
          >
            <T size={13} weight="bold" color={active ? (dark ? colors.ink : colors.white) : dark ? colors.faint : colors.muted}>
              {o}
            </T>
          </Pressable>
        );
      })}
    </View>
  );
}

export function Chips<T extends string>({ options, value, onChange, dark }: { options: readonly T[]; value: T; onChange: (v: T) => void; dark?: boolean }) {
  return (
    <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 8 }}>
      {options.map((o) => {
        const active = o === value;
        return (
          <Pressable
            key={o}
            onPress={() => onChange(o)}
            style={{
              paddingHorizontal: 14,
              paddingVertical: 8,
              borderRadius: radius.pill,
              backgroundColor: active ? (dark ? colors.violet : colors.ink) : dark ? colors.ink2 : colors.card,
              borderWidth: 1,
              borderColor: active ? (dark ? colors.violet : colors.ink) : dark ? colors.inkLine : colors.line,
            }}
          >
            <T size={13} weight="semibold" color={active || dark ? colors.white : colors.text}>
              {o}
            </T>
          </Pressable>
        );
      })}
    </ScrollView>
  );
}

/** A small on/off switch drawn by hand so it looks the same on every platform. */
export function Toggle({ value, onChange }: { value: boolean; onChange: (v: boolean) => void }) {
  return (
    <Pressable
      onPress={() => onChange(!value)}
      style={{ width: 48, height: 28, borderRadius: 14, padding: 3, backgroundColor: value ? colors.ink : '#D5D8E0', justifyContent: 'center' }}
    >
      <View
        style={{
          width: 22,
          height: 22,
          borderRadius: 11,
          backgroundColor: value ? colors.lime : colors.white,
          alignSelf: value ? 'flex-end' : 'flex-start',
        }}
      />
    </Pressable>
  );
}

/* ---------- Data display ---------- */

export function SectionTitle({ title, action, onAction, dark }: { title: string; action?: string; onAction?: () => void; dark?: boolean }) {
  return (
    <RowView style={{ justifyContent: 'space-between', marginTop: space.sm }}>
      <T size={17} weight="extrabold" color={dark ? colors.white : colors.text}>
        {title}
      </T>
      {action ? (
        <Pressable onPress={onAction} hitSlop={8}>
          <T size={13} weight="bold" color={dark ? colors.lime : colors.violet}>
            {action}
          </T>
        </Pressable>
      ) : null}
    </RowView>
  );
}

export function Delta({ value, dark }: { value: number; dark?: boolean }) {
  const up = value >= 0;
  const Icon = up ? ArrowUpRight : ArrowDownRight;
  const c = up ? (dark ? colors.lime : colors.green) : colors.red;
  return (
    <RowView gap={2}>
      <Icon size={14} color={c} strokeWidth={2.6} />
      <T size={12} weight="bold" color={c}>
        {Math.abs(value)}%
      </T>
    </RowView>
  );
}

export function StatCard({
  label,
  value,
  delta,
  icon,
  tone = 'neutral',
  dark,
  style,
}: {
  label: string;
  value: string;
  delta?: number;
  icon?: LucideIcon;
  tone?: Tone;
  dark?: boolean;
  style?: StyleProp<ViewStyle>;
}) {
  return (
    <Card dark={dark} style={[{ flex: 1, minWidth: 150, gap: 10 }, style]}>
      <RowView style={{ justifyContent: 'space-between' }}>
        {icon ? <IconTile icon={icon} tone={dark ? 'dark' : tone} size={36} /> : <View />}
        {delta !== undefined ? <Delta value={delta} dark={dark} /> : null}
      </RowView>
      <View>
        <T size={22} weight="extrabold" color={dark ? colors.white : colors.text}>
          {value}
        </T>
        <T size={12} weight="medium" color={dark ? colors.faint : colors.muted}>
          {label}
        </T>
      </View>
    </Card>
  );
}

export function ListRow({
  left,
  title,
  subtitle,
  right,
  onPress,
  chevron,
  dark,
  last,
}: {
  left?: React.ReactNode;
  title: string;
  subtitle?: string;
  right?: React.ReactNode;
  onPress?: () => void;
  chevron?: boolean;
  dark?: boolean;
  last?: boolean;
}) {
  return (
    <Pressable
      onPress={onPress}
      disabled={!onPress}
      style={({ pressed }) => [
        {
          flexDirection: 'row',
          alignItems: 'center',
          gap: space.md,
          paddingVertical: 12,
          borderBottomWidth: last ? 0 : StyleSheet.hairlineWidth,
          borderBottomColor: dark ? colors.inkLine : colors.line,
          opacity: pressed ? 0.7 : 1,
        },
      ]}
    >
      {left}
      <View style={{ flex: 1, gap: 2 }}>
        <T size={15} weight="semibold" color={dark ? colors.white : colors.text} numberOfLines={1}>
          {title}
        </T>
        {subtitle ? (
          <T size={13} color={dark ? colors.faint : colors.muted} numberOfLines={1}>
            {subtitle}
          </T>
        ) : null}
      </View>
      {right}
      {chevron ? <ChevronRight size={18} color={colors.faint} /> : null}
    </Pressable>
  );
}

export function Progress({ value, color = colors.ink, track = '#E9EBF0', height = 8 }: { value: number; color?: string; track?: string; height?: number }) {
  return (
    <View style={{ height, borderRadius: height, backgroundColor: track, overflow: 'hidden' }}>
      <View style={{ width: `${Math.min(100, Math.max(0, value * 100))}%`, height: '100%', borderRadius: height, backgroundColor: color }} />
    </View>
  );
}

export function Ring({
  value,
  size = 84,
  stroke = 10,
  color = colors.lime,
  track = 'rgba(255,255,255,0.12)',
  children,
}: {
  value: number;
  size?: number;
  stroke?: number;
  color?: string;
  track?: string;
  children?: React.ReactNode;
}) {
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;
  return (
    <View style={{ width: size, height: size, alignItems: 'center', justifyContent: 'center' }}>
      <Svg width={size} height={size} style={{ position: 'absolute', transform: [{ rotate: '-90deg' }] }}>
        <Circle cx={size / 2} cy={size / 2} r={r} stroke={track} strokeWidth={stroke} fill="none" />
        <Circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          stroke={color}
          strokeWidth={stroke}
          fill="none"
          strokeDasharray={`${c} ${c}`}
          strokeDashoffset={c * (1 - Math.min(1, value))}
          strokeLinecap="round"
        />
      </Svg>
      {children}
    </View>
  );
}

/** Bar chart. Highlights the last bar. Width adapts to the container. */
export function BarChart({
  data,
  labels,
  height = 140,
  color = colors.ink,
  highlight = colors.lime,
  dark,
}: {
  data: number[];
  labels?: string[];
  height?: number;
  color?: string;
  highlight?: string;
  dark?: boolean;
}) {
  const [w, setW] = React.useState(0);
  const max = Math.max(...data, 1);
  const gap = 8;
  const bw = w ? (w - gap * (data.length - 1)) / data.length : 0;
  return (
    <View onLayout={(e) => setW(e.nativeEvent.layout.width)}>
      {w > 0 && (
        <Svg width={w} height={height}>
          {data.map((v, i) => {
            const h = Math.max(6, (v / max) * (height - 6));
            return (
              <Rect
                key={i}
                x={i * (bw + gap)}
                y={height - h}
                width={bw}
                height={h}
                rx={Math.min(8, bw / 2)}
                fill={i === data.length - 1 ? highlight : dark ? colors.inkLine : color}
                opacity={i === data.length - 1 ? 1 : dark ? 1 : 0.9}
              />
            );
          })}
        </Svg>
      )}
      {labels ? (
        <RowView style={{ justifyContent: 'space-between', marginTop: 6 }}>
          {labels.map((l, i) => (
            <T key={i} size={11} weight="medium" color={dark ? colors.faint : colors.muted} style={{ width: bw || undefined }} align="center">
              {l}
            </T>
          ))}
        </RowView>
      ) : null}
    </View>
  );
}

/** Smooth area chart for trends. */
export function AreaChart({ data, height = 120, color = colors.lime, id = 'g' }: { data: number[]; height?: number; color?: string; id?: string }) {
  const [w, setW] = React.useState(0);
  const max = Math.max(...data);
  const min = Math.min(...data) * 0.85;
  const pts = data.map((v, i) => [(i / (data.length - 1)) * w, height - ((v - min) / (max - min || 1)) * (height - 12) - 6] as const);
  let d = '';
  pts.forEach(([x, y], i) => {
    if (i === 0) d = `M ${x} ${y}`;
    else {
      const [px, py] = pts[i - 1];
      const cx = (px + x) / 2;
      d += ` C ${cx} ${py}, ${cx} ${y}, ${x} ${y}`;
    }
  });
  return (
    <View onLayout={(e) => setW(e.nativeEvent.layout.width)} style={{ height }}>
      {w > 0 && (
        <Svg width={w} height={height}>
          <Defs>
            <SvgGradient id={id} x1="0" y1="0" x2="0" y2="1">
              <Stop offset="0" stopColor={color} stopOpacity={0.45} />
              <Stop offset="1" stopColor={color} stopOpacity={0} />
            </SvgGradient>
          </Defs>
          <Path d={`${d} L ${w} ${height} L 0 ${height} Z`} fill={`url(#${id})`} />
          <Path d={d} stroke={color} strokeWidth={3} fill="none" strokeLinecap="round" />
          <Circle cx={pts[pts.length - 1][0] - 4} cy={pts[pts.length - 1][1]} r={5} fill={color} stroke={colors.ink} strokeWidth={2} />
        </Svg>
      )}
    </View>
  );
}

/** Instagram glyph (brand icons are not in the icon set). */
export function InstagramIcon({ size = 20, color = colors.white }: { size?: number; color?: string }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={2.2} strokeLinecap="round">
      <Rect x={3} y={3} width={18} height={18} rx={5} />
      <Circle cx={12} cy={12} r={4} />
      <Circle cx={17.5} cy={6.5} r={0.6} fill={color} />
    </Svg>
  );
}

export function Divider({ dark }: { dark?: boolean }) {
  return <View style={{ height: StyleSheet.hairlineWidth, backgroundColor: dark ? colors.inkLine : colors.line }} />;
}

const styles = StyleSheet.create({
  column: { width: '100%', maxWidth: MAX_WIDTH, alignSelf: 'center', paddingHorizontal: space.xl, gap: space.lg },
  card: { backgroundColor: colors.card, borderRadius: radius.lg, ...shadow },
  cardDark: { backgroundColor: colors.ink2, shadowOpacity: 0, borderWidth: 1, borderColor: colors.inkLine },
  dot: { position: 'absolute', top: 9, right: 10, width: 8, height: 8, borderRadius: 4, backgroundColor: colors.red, borderWidth: 1.5, borderColor: colors.white },
  search: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    backgroundColor: colors.card,
    borderRadius: radius.pill,
    paddingHorizontal: 16,
    height: 48,
    borderWidth: 1,
    borderColor: colors.line,
  },
  input: {
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.line,
    borderRadius: radius.md,
    paddingHorizontal: 14,
    height: 50,
    fontFamily: fonts.medium,
    fontSize: 15,
    color: colors.text,
  },
  segment: { flexDirection: 'row', backgroundColor: '#E9EBF0', borderRadius: radius.pill, padding: 4 },
  segmentItem: { flex: 1, paddingVertical: 9, borderRadius: radius.pill, alignItems: 'center' },
});

/** Full-screen loading / error states used while API data arrives. */
export function Loading({ dark }: { dark?: boolean }) {
  return (
    <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: dark ? colors.ink : colors.bg, minHeight: 300 }}>
      <ActivityIndicator size="large" color={dark ? colors.lime : colors.ink} />
    </View>
  );
}

export function ErrorState({ message, onRetry, dark }: { message: string; onRetry?: () => void; dark?: boolean }) {
  return (
    <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', padding: 32, gap: 14, backgroundColor: dark ? colors.ink : colors.bg, minHeight: 300 }}>
      <T size={16} weight="bold" color={dark ? colors.white : colors.text} align="center">
        {message}
      </T>
      {onRetry ? <Button label="Try again" variant={dark ? 'primary' : 'dark'} small onPress={onRetry} /> : null}
    </View>
  );
}

/** Small inline message, e.g. under a form. */
export function Notice({ text, tone = 'red' }: { text: string; tone?: Tone }) {
  const t = toneColors[tone];
  return (
    <View style={{ backgroundColor: t.bg, borderRadius: radius.md, padding: 12 }}>
      <T size={13} weight="semibold" color={t.fg}>
        {text}
      </T>
    </View>
  );
}
