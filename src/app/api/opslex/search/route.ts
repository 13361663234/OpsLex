import { NextResponse } from 'next/server';
import { z } from 'zod';

import { searchTerms } from '@/features/opslex/domain/search';

const querySchema = z.string().trim().min(1).max(300);

export async function GET(request: Request) {
  const url = new URL(request.url);
  const parsed = querySchema.safeParse(url.searchParams.get('q'));
  if (!parsed.success) {
    return NextResponse.json(
      { data: null, error: { code: 'INVALID_QUERY', message: '请输入不超过 300 个字符的英文内容。' } },
      { status: 400 }
    );
  }
  const results = searchTerms(parsed.data);
  return NextResponse.json({
    data: results,
    error: null,
    meta: { count: results.length, source: 'reviewed-static-dictionary' },
  });
}

