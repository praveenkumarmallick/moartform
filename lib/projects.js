import 'server-only';
import { loadProjects, projectConfig } from './project-source';

export function getProjects() {
  return loadProjects(projectConfig(process.env));
}
