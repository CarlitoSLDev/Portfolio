import type { Metadata } from "next";
import { ProjectCaseStudy } from "@/components/project-case-study";
import { projects } from "@/lib/content";

const project = projects.find((p) => p.slug === "password-manager")!;

export const metadata: Metadata = {
  title: `${project.name} | Case Study`,
  description: project.tagline,
};

export default function PasswordManagerPage() {
  return <ProjectCaseStudy project={project} />;
}
