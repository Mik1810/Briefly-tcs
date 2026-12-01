import type { APIRoute } from 'astro';
import { makeBriefingIndex } from '../lib/content/briefing-index.ts';
import { getSite } from '../lib/content/repository.ts';

export const prerender = true;

export const GET: APIRoute = async () => {
  const { briefings } = await getSite();
  return Response.json(makeBriefingIndex(briefings));
};
