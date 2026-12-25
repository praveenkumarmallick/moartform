import Content from "../../components/pages/ConstructionContent";
import { pageMetadata } from "../../lib/metadata";
import { getProjects } from "../../lib/projects";
export const metadata = pageMetadata.construction;
export const revalidate = 60;
export default async function Page() {
  return <Content projects={await getProjects()} />;
}
