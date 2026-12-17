import { Redirect } from 'expo-router';
import { Loading } from '@/components/ui';
import { homeFor } from '@/lib/routes';
import { useSession } from '@/lib/session';

export default function Index() {
  const { ready, me } = useSession();
  if (!ready) return <Loading dark />;
  return <Redirect href={me ? homeFor(me) : '/login'} />;
}
