import { Robot, WifiHigh, Check } from "@phosphor-icons/react/dist/ssr";
import { skills } from "@/lib/content";
import { Reveal } from "@/components/reveal";

const clusters = [
  {
    title: "IT & Networking",
    icon: WifiHigh,
    items: skills.itNetworking,
    tinted: false,
  },
  {
    title: "AI-Assisted Development",
    icon: Robot,
    items: skills.aiDev,
    tinted: true,
  },
];

export function Skills() {
  return (
    <section id="skills" className="mx-auto max-w-6xl px-6 py-16 md:py-24">
      <Reveal>
        <h2 className="text-3xl font-semibold tracking-tight">Skills</h2>
        <p className="mt-4 max-w-[55ch] text-base leading-relaxed text-muted">
          Two sides of the same job: keeping infrastructure running, and
          building the software on top of it.
        </p>
      </Reveal>

      <Reveal className="mt-10 grid gap-6 md:grid-cols-2">
        {clusters.map((cluster) => (
          <div
            key={cluster.title}
            className={`rounded-2xl border p-6 sm:p-8 ${
              cluster.tinted
                ? "border-accent/30 bg-accent/5"
                : "border-border bg-surface"
            }`}
          >
            <div className="flex items-center gap-3">
              <cluster.icon
                size={22}
                weight="duotone"
                className="text-accent"
              />
              <h3 className="font-medium">{cluster.title}</h3>
            </div>
            <ul className="mt-6 flex flex-col gap-3">
              {cluster.items.map((item) => (
                <li key={item} className="flex items-center gap-3 text-sm">
                  <Check
                    size={14}
                    weight="bold"
                    className="shrink-0 text-accent"
                  />
                  <span className="text-muted">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </Reveal>
    </section>
  );
}
