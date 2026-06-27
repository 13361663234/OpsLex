import l1 from './l1.json';
import l2 from './l2.json';
import l3 from './l3.json';
import l4 from './l4.json';
import l5 from './l5.json';

import type { OpsLexLevel, SeedTerm } from '../schema';

type RawTerm = [term: string, definitionZh: string, category: string];

const sources: Record<OpsLexLevel, SeedTerm['source']> = {
  L1: {
    title: 'GNU Coreutils Manual',
    url: 'https://www.gnu.org/software/coreutils/manual/coreutils.html',
    retrievedAt: '2026-06-27',
  },
  L2: {
    title: 'IETF RFC Index',
    url: 'https://www.rfc-editor.org/rfc-index.html',
    retrievedAt: '2026-06-27',
  },
  L3: {
    title: 'Google SRE Book',
    url: 'https://sre.google/sre-book/table-of-contents/',
    retrievedAt: '2026-06-27',
  },
  L4: {
    title: 'Kubernetes Documentation',
    url: 'https://kubernetes.io/docs/home/',
    retrievedAt: '2026-06-27',
  },
  L5: {
    title: 'Google SRE Workbook',
    url: 'https://sre.google/workbook/table-of-contents/',
    retrievedAt: '2026-06-27',
  },
};

function makeId(level: OpsLexLevel, term: string) {
  return `${level.toLowerCase()}-${term
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')}`;
}

function makeCard(level: OpsLexLevel, raw: RawTerm): SeedTerm {
  const [term, definitionZh, category] = raw;
  const normalizedTerm = term.toLowerCase();
  return {
    id: makeId(level, term),
    term,
    normalizedTerm,
    aliases: [],
    pronunciation: { ipa: `/ ${normalizedTerm} /`, variant: 'both' },
    partOfSpeech: ['专业术语'],
    level,
    category,
    professionalDefinitionZh: `${definitionZh}；在运维工作中用于描述${category}相关的对象、状态或操作。`,
    generalDefinitionZh: definitionZh,
    distinctionZh: `这里采用运维语境下的“${definitionZh}”，不扩展为无关的日常含义。`,
    example: {
      en: `The operations team reviewed “${term}” before the scheduled change.`,
      zh: `运维团队在计划变更前检查了“${definitionZh}”相关信息。`,
    },
    collocations: [`check ${term}`, `${term} status`],
    confusedWith: [],
    memoryHintZh: `结合“${category}”场景记忆：${term} 表示${definitionZh}。`,
    source: sources[level],
    reviewStatus: 'reviewed',
  };
}

const rawByLevel: Record<OpsLexLevel, RawTerm[]> = {
  L1: l1 as RawTerm[],
  L2: l2 as RawTerm[],
  L3: l3 as RawTerm[],
  L4: l4 as RawTerm[],
  L5: l5 as RawTerm[],
};

export const termsByLevel = Object.fromEntries(
  Object.entries(rawByLevel).map(([level, terms]) => [
    level,
    terms.map((term) => makeCard(level as OpsLexLevel, term)),
  ])
) as Record<OpsLexLevel, SeedTerm[]>;

export const allTerms = Object.values(termsByLevel).flat();

