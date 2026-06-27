import { allTerms } from '../content/terms';

function normalize(value: string) {
  return value.trim().toLowerCase().replace(/\s+/g, ' ');
}

export function searchTerms(query: string) {
  const normalized = normalize(query);
  if (!normalized || normalized.length > 300) return [];

  const exact = allTerms.filter(
    (term) =>
      term.normalizedTerm === normalized ||
      term.aliases.some((alias) => normalize(alias) === normalized)
  );
  if (exact.length) return exact;

  const prefix = allTerms.filter(
    (term) =>
      term.normalizedTerm.startsWith(normalized) ||
      term.aliases.some((alias) => normalize(alias).startsWith(normalized))
  );
  if (prefix.length) return prefix.slice(0, 10);

  const padded = ` ${normalized.replace(/[^a-z0-9/+.-]+/g, ' ')} `;
  return allTerms
    .filter((term) => padded.includes(` ${term.normalizedTerm} `))
    .sort((a, b) => b.normalizedTerm.length - a.normalizedTerm.length)
    .slice(0, 10);
}

