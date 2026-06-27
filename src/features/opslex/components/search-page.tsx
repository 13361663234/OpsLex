'use client';

import { useState } from 'react';
import { BookmarkPlus, Search as SearchIcon, Volume2 } from 'lucide-react';

import { Button } from '@/shared/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/shared/components/ui/card';
import { Input } from '@/shared/components/ui/input';

import { searchTerms } from '../domain/search';
import { useOpsLexProgress } from './progress-provider';

export function SearchPage({ initialQuery = '' }: { initialQuery?: string }) {
  const [query, setQuery] = useState(initialQuery);
  const [submitted, setSubmitted] = useState(initialQuery);
  const { progress, dispatch } = useOpsLexProgress();
  const results = searchTerms(submitted);

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <div>
        <h1 className="text-3xl font-bold">专业查词</h1>
        <p className="text-muted-foreground mt-2">支持词汇、术语、缩写，以及短句中的已收录术语。</p>
      </div>
      <form
        className="flex gap-2"
        onSubmit={(event) => {
          event.preventDefault();
          setSubmitted(query);
        }}
      >
        <Input
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          maxLength={300}
          placeholder="例如：failover 或 The pod failed its health check"
          className="h-11"
        />
        <Button type="submit" size="lg"><SearchIcon /> 查询</Button>
      </form>
      {submitted && results.length === 0 && (
        <Card><CardContent className="py-10 text-center">
          <p className="font-semibold">审核词库中暂无可靠结果</p>
          <p className="text-muted-foreground mt-2 text-sm">不会猜测释义。请缩短输入、补充上下文或提交收录建议。</p>
        </CardContent></Card>
      )}
      {results.map((term) => {
        const saved = progress.vocabulary.some((item) => item.termId === term.id);
        return (
          <Card key={term.id}>
            <CardHeader>
              <div className="flex items-start justify-between gap-4">
                <div>
                  <span className="text-primary text-xs font-bold">{term.level} · {term.category}</span>
                  <CardTitle className="mt-2 text-2xl">{term.term}</CardTitle>
                  <p className="text-muted-foreground mt-1 text-sm">{term.pronunciation.ipa}</p>
                </div>
                <Button
                  variant="outline"
                  size="icon"
                  aria-label={`朗读 ${term.term}`}
                  onClick={() => window.speechSynthesis?.speak(new SpeechSynthesisUtterance(term.term))}
                ><Volume2 /></Button>
              </div>
            </CardHeader>
            <CardContent className="space-y-5">
              <div><p className="text-sm font-semibold">运维语境</p><p className="mt-1">{term.professionalDefinitionZh}</p></div>
              <div className="bg-muted rounded-lg p-4"><p>{term.example.en}</p><p className="text-muted-foreground mt-1 text-sm">{term.example.zh}</p></div>
              <div className="flex flex-wrap gap-2">{term.collocations.map((item) => <span key={item} className="border rounded-full px-3 py-1 text-xs">{item}</span>)}</div>
              <Button
                disabled={saved}
                onClick={() => dispatch({ type: 'add-vocabulary', termId: term.id, context: submitted, now: new Date().toISOString() })}
              ><BookmarkPlus /> {saved ? '已加入生词本' : '加入生词本'}</Button>
              <p className="text-muted-foreground text-xs">来源：{term.source.title} · 已审核</p>
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
}

