import { SearchPage } from '@/features/opslex/components/search-page';

export default async function SearchRoute({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  const { q = '' } = await searchParams;
  return <SearchPage initialQuery={q} />;
}

