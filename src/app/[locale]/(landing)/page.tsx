import { redirect } from 'next/navigation';

import { getOpsLexHomePath } from '@/features/opslex/domain/routing';

export default async function LandingPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  redirect(getOpsLexHomePath(locale));
}
