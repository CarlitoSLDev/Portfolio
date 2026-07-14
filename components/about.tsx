import { education, experience, summary } from "@/lib/content";
import { Reveal } from "@/components/reveal";

export function About() {
  return (
    <section id="about" className="mx-auto max-w-6xl px-6 py-16 md:py-24">
      <Reveal className="grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <h2 className="text-3xl font-semibold tracking-tight">About</h2>
          <p className="mt-6 max-w-[60ch] text-base leading-relaxed text-muted">
            {summary}
          </p>
          <p className="mt-6 text-sm text-muted">
            {education.degree}
            <br />
            <span className="text-foreground">{education.school}</span>
            <span className="mx-2">&middot;</span>
            {education.period}
          </p>
        </div>

        <div className="lg:col-span-7">
          <ul className="flex flex-col divide-y divide-border border-t border-border">
            {experience.map((entry) => (
              <li
                key={`${entry.company}-${entry.period}`}
                className="grid gap-2 py-6 sm:grid-cols-[9rem_1fr] sm:gap-6"
              >
                <p className="font-mono text-xs text-muted">{entry.period}</p>
                <div>
                  <h3 className="font-medium">{entry.role}</h3>
                  <p className="mt-0.5 text-sm text-muted">{entry.company}</p>
                  <ul className="mt-3 flex flex-col gap-1.5">
                    {entry.bullets.map((bullet) => (
                      <li
                        key={bullet}
                        className="text-sm leading-relaxed text-muted"
                      >
                        {bullet}
                      </li>
                    ))}
                  </ul>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </Reveal>
    </section>
  );
}
