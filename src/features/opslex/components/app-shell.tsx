'use client';

import { type ReactNode, useEffect } from 'react';
import { BookOpen, House, RotateCcw, Search, UserRound } from 'lucide-react';

import { Link, usePathname } from '@/core/i18n/navigation';
import { cn } from '@/shared/lib/utils';

import { ProgressProvider } from './progress-provider';

const nav = [
  { href: '/app', label: '首页', icon: House },
  { href: '/learn', label: '学习', icon: BookOpen },
  { href: '/search', label: '查词', icon: Search },
  { href: '/review', label: '复习', icon: RotateCcw },
  { href: '/me', label: '我的', icon: UserRound },
];

export function OpsLexAppShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  useEffect(() => {
    if ('serviceWorker' in navigator && process.env.NODE_ENV === 'production') {
      navigator.serviceWorker.register('/sw.js').catch(() => undefined);
    }
  }, []);
  return (
    <ProgressProvider>
      <div className="bg-muted/30 min-h-screen">
        <aside className="bg-background fixed inset-y-0 left-0 z-30 hidden w-60 border-r lg:block">
          <div className="flex h-20 items-center border-b px-6">
            <Link href="/app" className="text-2xl font-black tracking-tight">
              Ops<span className="text-primary">Lex</span>
            </Link>
          </div>
          <nav className="space-y-1 p-4" aria-label="主要导航">
            {nav.map((item) => {
              const active = pathname === item.href || pathname.startsWith(`${item.href}/`);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    'flex items-center gap-3 rounded-lg px-4 py-3 text-sm font-medium',
                    active
                      ? 'bg-primary text-primary-foreground'
                      : 'text-muted-foreground hover:bg-muted hover:text-foreground'
                  )}
                >
                  <item.icon className="size-5" />
                  {item.label}
                </Link>
              );
            })}
          </nav>
          <div className="absolute right-4 bottom-5 left-4 rounded-xl border p-4">
            <p className="text-xs font-medium">当前阶段</p>
            <p className="mt-1 text-xl font-bold">L1 基础环境</p>
            <div className="bg-muted mt-3 h-2 overflow-hidden rounded-full">
              <div className="bg-primary h-full w-1/5" />
            </div>
          </div>
        </aside>
        <header className="bg-background sticky top-0 z-20 border-b lg:ml-60">
          <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6">
            <Link href="/app" className="text-xl font-black lg:hidden">
              Ops<span className="text-primary">Lex</span>
            </Link>
            <p className="text-muted-foreground hidden text-sm sm:block">
              每天 10 分钟，学会工作中真正用得到的运维英语
            </p>
            <span className="bg-primary/10 text-primary rounded-full px-3 py-1 text-xs font-semibold">
              静态审核词库 · 250 词
            </span>
          </div>
        </header>
        <main className="mx-auto max-w-7xl px-4 py-6 pb-24 sm:px-6 lg:ml-60 lg:py-8">
          {children}
        </main>
        <nav
          className="bg-background fixed inset-x-0 bottom-0 z-40 grid grid-cols-5 border-t lg:hidden"
          aria-label="移动端导航"
        >
          {nav.map((item) => {
            const active = pathname === item.href || pathname.startsWith(`${item.href}/`);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  'flex min-h-16 flex-col items-center justify-center gap-1 text-xs',
                  active ? 'text-primary font-semibold' : 'text-muted-foreground'
                )}
              >
                <item.icon className="size-5" />
                {item.label}
              </Link>
            );
          })}
        </nav>
      </div>
    </ProgressProvider>
  );
}
