import Content from "../components/pages/IndexContent";
import { pageMetadata } from "../lib/metadata";
import { getProjects } from "../lib/projects";
export const metadata = pageMetadata.index;
export const revalidate = 60;
export default async function Page() {
  return <Content projects={await getProjects()} />;
}
