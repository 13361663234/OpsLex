import { seedTermSchema } from '../src/features/opslex/content/schema';
import { allTerms, termsByLevel } from '../src/features/opslex/content/terms';

for (const term of allTerms) seedTermSchema.parse(term);

console.log(
  JSON.stringify({
    message: 'OpsLex static content validated and ready for database upsert.',
    total: allTerms.length,
    levels: Object.fromEntries(
      Object.entries(termsByLevel).map(([level, terms]) => [level, terms.length])
    ),
  })
);

