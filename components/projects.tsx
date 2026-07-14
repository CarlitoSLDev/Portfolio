import { projects } from "@/lib/content";
import { ProjectCard } from "@/components/project-card";
import { Reveal } from "@/components/reveal";

export function Projects() {
  return (
    <section id="work" className="mx-auto max-w-6xl px-6 py-16 md:py-24">
      <Reveal>
        <h2 className="text-3xl font-semibold tracking-tight">
          Selected work
        </h2>
        <p className="mt-4 max-w-[55ch] text-base leading-relaxed text-muted">
          Two live apps, built end to end with AI-assisted development.
        </p>
      </Reveal>

      <Reveal className="mt-10 grid gap-6 md:grid-cols-2">
        {projects.map((project) => (
          <ProjectCard key={project.slug} project={project} />
        ))}
      </Reveal>
    </section>
  );
}
