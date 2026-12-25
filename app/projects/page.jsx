import Content from "../../components/pages/ProjectsContent";
import { pageMetadata } from "../../lib/metadata";
import { getProjects } from "../../lib/projects";
export const metadata = pageMetadata.projects;
export const revalidate = 60;
export default async function Page() {
  return <Content projects={await getProjects()} />;
}
