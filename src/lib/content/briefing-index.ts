import type { Briefing } from './types.ts';

export function makeBriefingIndex(briefings: readonly Briefing[]) {
  return {
    latestDate: briefings[0]?.date ?? null,
    results: briefings.flatMap(({ date, results }) =>
      results.map(({ title, sources }) => ({
        date,
        title,
        sourceUrls: sources.flatMap(({ url }) => (url ? [url] : [])),
      })),
    ),
  };
}
