import 'server-only';
import { loadProjects } from './project-source';

export function getProjects() {
  return loadProjects({
    url: process.env.SUPABASE_URL?.trim(),
    key: process.env.SUPABASE_PUBLISHABLE_KEY?.trim(),
  });
}
