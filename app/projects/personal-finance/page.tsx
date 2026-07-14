import type { Metadata } from "next";
import { ProjectCaseStudy } from "@/components/project-case-study";
import { projects } from "@/lib/content";

const project = projects.find((p) => p.slug === "personal-finance")!;

export const metadata: Metadata = {
  title: `${project.name} | Case Study`,
  description: project.tagline,
};

export default function PersonalFinancePage() {
  return <ProjectCaseStudy project={project} />;
}
