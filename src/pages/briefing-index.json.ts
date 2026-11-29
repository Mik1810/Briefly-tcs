import type { APIRoute } from 'astro';
import { getSite } from '../lib/content/repository.ts';

export const prerender = true;

export const GET: APIRoute = async () => {
  const { briefings } = await getSite();
  const results = briefings.flatMap(({ date, results }) =>
    results.map(({ title, sources }) => ({
      date,
      title,
      sourceUrls: sources.flatMap(({ url }) => (url ? [url] : [])),
    })),
  );

  return Response.json({ latestDate: briefings[0]?.date ?? null, results });
};
