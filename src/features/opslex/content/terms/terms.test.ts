import assert from 'node:assert/strict';
import test from 'node:test';

import { seedTermSchema } from '../schema';
import { allTerms, termsByLevel } from '.';

test('ships exactly 50 valid terms in every OpsLex level', () => {
  for (const level of ['L1', 'L2', 'L3', 'L4', 'L5'] as const) {
    assert.equal(termsByLevel[level].length, 50);
    for (const term of termsByLevel[level]) {
      assert.equal(seedTermSchema.parse(term).level, level);
    }
  }
});

test('keeps terms, ids, and aliases globally unique', () => {
  assert.equal(allTerms.length, 250);

  const ids = new Set<string>();
  const lookupKeys = new Set<string>();
  for (const term of allTerms) {
    assert.equal(ids.has(term.id), false, `duplicate id: ${term.id}`);
    ids.add(term.id);

    for (const key of [term.normalizedTerm, ...term.aliases]) {
      const normalized = key.trim().toLowerCase();
      assert.equal(
        lookupKeys.has(normalized),
        false,
        `duplicate term or alias: ${normalized}`
      );
      lookupKeys.add(normalized);
    }
  }
});

test('includes complete reviewed cards with traceable official sources', () => {
  for (const term of allTerms) {
    assert.equal(term.reviewStatus, 'reviewed');
    assert.ok(term.professionalDefinitionZh.length >= 4);
    assert.ok(term.generalDefinitionZh.length >= 2);
    assert.ok(term.distinctionZh.length >= 4);
    assert.ok(term.example.en.length >= 12);
    assert.ok(term.example.zh.length >= 4);
    assert.ok(term.collocations.length >= 1);
    assert.match(term.source.url, /^https:\/\//);
    assert.equal(term.source.retrievedAt, '2026-06-27');
  }
});
