// Shared data contract. Database reads use the Supabase PostgREST API.
import seed from '../data/projects.json' with { type: 'json' };

export const columns = 'id,title,category,location,instagram_url,images,is_constructed,sort_order,published';

export function validImage(value) {
  if (typeof value !== 'string') return false;
  if (value.startsWith('/images/') && !value.endsWith('/') && !value.includes('..')) return true;
  try { return new URL(value).protocol === 'https:'; }
  catch { return false; }
}

export function normalizeProjects(rows) {
  if (!Array.isArray(rows)) throw new Error('Invalid project response');
  return rows.filter(row => row.published === true).map(row => ({
    id: row.id,
    title: row.title,
    category: row.category,
    location: row.location,
    instagram_url: row.instagram_url || '',
    images: (Array.isArray(row.images) ? row.images : []).filter(validImage),
    is_constructed: row.is_constructed === true,
    sort_order: row.sort_order,
  })).sort((a, b) => a.sort_order - b.sort_order || a.id - b.id);
}

// Accept Supabase's standard Next.js variables as well as the existing
// server-only pair. Never mix a URL and key from two different pairs.
export function projectConfig(env) {
  const server = { url: env.SUPABASE_URL?.trim(), key: env.SUPABASE_PUBLISHABLE_KEY?.trim() };
  const publicConfig = { url: env.NEXT_PUBLIC_SUPABASE_URL?.trim(), key: env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY?.trim() };
  if (server.url || server.key) {
    if (!server.url || !server.key) throw new Error('Configure both SUPABASE_URL and SUPABASE_PUBLISHABLE_KEY.');
    return server;
  }
  if ((publicConfig.url || publicConfig.key) && (!publicConfig.url || !publicConfig.key)) {
    throw new Error('Configure both NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY.');
  }
  return publicConfig;
}

export async function loadProjects({url, key, fetcher = fetch} = {}) {
  if (!url && !key) return normalizeProjects(seed);
  if (!url || !key) throw new Error('Configure both SUPABASE_URL and SUPABASE_PUBLISHABLE_KEY.');
  const endpoint = new URL('/rest/v1/projects', url);
  if (endpoint.protocol !== 'https:' && endpoint.hostname !== 'localhost' && endpoint.hostname !== '127.0.0.1') {
    throw new Error('Supabase URL must use HTTPS.');
  }
  endpoint.searchParams.set('select', columns);
  endpoint.searchParams.set('published', 'eq.true');
  endpoint.searchParams.set('order', 'sort_order.asc,id.asc');
  const all = [];
  const batch = 200;
  for (let offset = 0; ; offset += batch) {
    endpoint.searchParams.set('limit', String(batch));
    endpoint.searchParams.set('offset', String(offset));
    const headers = { apikey: key, Accept: 'application/json' };
    // Legacy anon JWT requires Authorization; new publishable key uses apikey alone.
    if (key.startsWith('eyJ')) headers.Authorization = 'Bearer ' + key;
    const response = await fetcher(endpoint.toString(), {
      headers,
      next: { revalidate: 60 },
      signal: AbortSignal.timeout(8000),
    });
    if (!response.ok) throw new Error('Supabase projects request failed (HTTP '+response.status+').');
    const rows = await response.json();
    if (!Array.isArray(rows)) throw new Error('Invalid Supabase project response.');
    all.push(...rows);
    if (rows.length < batch) break;
  }
  // An empty configured database must remain empty. Never fall back to old
  // data on a database error, since old content may have been unpublished.
  return normalizeProjects(all);
}
