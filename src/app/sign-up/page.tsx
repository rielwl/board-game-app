import type { Metadata } from 'next';
import { redirect } from 'next/navigation';

import { SignUpForm } from '@/components/auth-forms';
import { Card, PageHeader } from '@/components/ui';
import { getSessionUser } from '@/lib/authz';
import { safeNext } from '@/lib/safe-next';

export const metadata: Metadata = { title: 'Create an account' };

export default async function SignUpPage({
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
      <PageHeader
        title="Create your account"
        subtitle="You will need one to organise a night or to join someone else's."
      />
      <Card>
        <SignUpForm next={next} />
      </Card>
    </div>
  );
}
