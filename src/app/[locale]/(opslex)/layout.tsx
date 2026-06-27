import type { ReactNode } from 'react';

import { OpsLexAppShell } from '@/features/opslex/components/app-shell';

export default function OpsLexLayout({ children }: { children: ReactNode }) {
  return <OpsLexAppShell>{children}</OpsLexAppShell>;
}

