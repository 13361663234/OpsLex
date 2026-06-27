import { z } from 'zod';

export const opsLexLevelSchema = z.enum(['L1', 'L2', 'L3', 'L4', 'L5']);

export const seedTermSchema = z.object({
  id: z.string().min(3),
  term: z.string().min(1),
  normalizedTerm: z.string().min(1),
  aliases: z.array(z.string().min(1)),
  pronunciation: z.object({
    ipa: z.string().min(1),
    variant: z.enum(['US', 'UK', 'both']),
  }),
  partOfSpeech: z.array(z.string().min(1)).min(1),
  level: opsLexLevelSchema,
  category: z.string().min(1),
  professionalDefinitionZh: z.string().min(4),
  generalDefinitionZh: z.string().min(2),
  distinctionZh: z.string().min(4),
  example: z.object({
    en: z.string().min(12),
    zh: z.string().min(4),
  }),
  collocations: z.array(z.string().min(1)).min(1),
  confusedWith: z.array(
    z.object({
      term: z.string().min(1),
      distinctionZh: z.string().min(2),
    })
  ),
  memoryHintZh: z.string().optional(),
  relatedCommands: z.array(z.string()).optional(),
  source: z.object({
    title: z.string().min(1),
    url: z.string().url(),
    retrievedAt: z.string().date(),
  }),
  reviewStatus: z.literal('reviewed'),
});

export type OpsLexLevel = z.infer<typeof opsLexLevelSchema>;
export type SeedTerm = z.infer<typeof seedTermSchema>;

