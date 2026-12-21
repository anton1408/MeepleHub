'use server';

import type { BggSearchResult } from '@meeplehub/bgg-client/bgg';
import { bgg } from '@/shared/api/bgg';

export async function searchGames(query: string): Promise<BggSearchResult[]> {
  const q = query.trim();

  if (!q) return [];
  if (q.length < 1) return [];

  return bgg.search(q, { type: 'boardgame' });
}
