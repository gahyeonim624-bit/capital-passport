import { createClient, type SupabaseClient } from '@supabase/supabase-js';

export interface ScoreRow {
  nickname: string;
  score: number;
  created_at: string;
}

const url = import.meta.env.VITE_SUPABASE_URL as string | undefined;
const key = import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined;

const client: SupabaseClient | null = url && key ? createClient(url, key) : null;

export const rankingEnabled = client !== null;

/** 점수를 등록하고 내 순위(나보다 점수가 높은 기록 수 + 1)를 돌려준다. 실패 시 null. */
export async function submitScore(nickname: string, score: number): Promise<{ rank: number } | null> {
  if (!client) return null;
  try {
    const { error } = await client.from('scores').insert({ nickname: nickname.trim(), score });
    if (error) return null;
    const { count, error: countError } = await client
      .from('scores')
      .select('id', { count: 'exact', head: true })
      .gt('score', score);
    if (countError || count === null) return null;
    return { rank: count + 1 };
  } catch {
    return null;
  }
}

/** 상위 기록 조회. 점수 내림차순, 같으면 먼저 기록한 사람이 위. 실패 시 null. */
export async function fetchTop(limit = 50): Promise<ScoreRow[] | null> {
  if (!client) return null;
  try {
    const { data, error } = await client
      .from('scores')
      .select('nickname, score, created_at')
      .order('score', { ascending: false })
      .order('created_at', { ascending: true })
      .limit(limit);
    if (error) return null;
    return data as ScoreRow[];
  } catch {
    return null;
  }
}
