import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowSquareOut } from "@phosphor-icons/react/dist/ssr";
import type { Project } from "@/lib/content";

export function ProjectCaseStudy({ project }: { project: Project }) {
  return (
    <article className="mx-auto max-w-4xl px-6 py-16">
      <Link
        href="/#work"
        className="inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-foreground"
      >
        <ArrowLeft size={16} />
        Back to work
      </Link>

      <h1 className="mt-8 text-4xl font-semibold tracking-tight md:text-5xl">
        {project.name}
      </h1>
      <p className="mt-3 max-w-[55ch] text-lg text-muted">
        {project.tagline}
      </p>

      <div className="relative mt-10 aspect-video overflow-hidden rounded-2xl border border-border">
        <Image
          src={project.image}
          alt={`${project.name} screenshot`}
          fill
          sizes="(min-width: 1024px) 896px, 100vw"
          className="object-cover object-top"
          priority
        />
      </div>

      <div className="mt-10 grid gap-10 sm:grid-cols-[1fr_14rem]">
        <p className="max-w-[60ch] text-base leading-relaxed text-muted">
          {project.description}
        </p>

        <div>
          <h2 className="text-sm font-medium text-foreground">Built with</h2>
          <ul className="mt-4 flex flex-col gap-2">
            {project.stack.map((tech) => (
              <li key={tech} className="text-sm text-muted">
                {tech}
              </li>
            ))}
          </ul>
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noreferrer"
            className="mt-6 inline-flex items-center gap-2 rounded-full bg-accent px-5 py-2.5 text-sm font-medium text-accent-foreground"
          >
            View live
            <ArrowSquareOut size={16} weight="bold" />
          </a>
        </div>
      </div>
    </article>
  );
}
