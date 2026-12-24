import type { Metadata } from 'next';
import { redirect } from 'next/navigation';

import { SignInForm } from '@/components/auth-forms';
import { Card, PageHeader } from '@/components/ui';
import { getSessionUser } from '@/lib/authz';
import { safeNext } from '@/lib/safe-next';

export const metadata: Metadata = { title: 'Sign in' };

export default async function SignInPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const params = await searchParams;
  const next = safeNext(params.next);

  const user = await getSessionUser();
  if (user) redirect(next);

  return (
    <div className="mx-auto max-w-md">
      <PageHeader title="Welcome back" subtitle="Sign in to see your game nights." />
      <Card>
        <SignInForm next={next} />
      </Card>
    </div>
  );
}
