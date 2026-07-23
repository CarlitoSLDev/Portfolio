import Image from "next/image";
import { ArrowRight } from "@phosphor-icons/react/dist/ssr";

export function Hero() {
  return (
    <section
      id="top"
      className="mx-auto flex max-w-6xl flex-col justify-center px-6 py-14 sm:py-20 lg:min-h-[calc(100dvh-4rem)] lg:py-16"
    >
      <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-7">
          <div className="mb-6 h-20 w-20 overflow-hidden rounded-2xl border border-border shadow-lg shadow-black/10 lg:hidden">
            <Image
              src="/images/carl-mayorga.jpg"
              alt="Carl Anthony Mayorga"
              width={80}
              height={80}
              quality={90}
              className="h-full w-full object-cover object-[50%_18%]"
              priority
            />
          </div>
          <h1 className="text-3xl font-semibold tracking-tight text-balance sm:text-4xl md:text-5xl lg:text-6xl">
            IT Support Specialist,
            <br />
            AI-Assisted Developer.
          </h1>
          <p className="mt-6 max-w-[46ch] text-base leading-relaxed text-muted sm:text-lg">
            Manila-based technician who keeps networks running and ships
            full-stack apps using Claude Code and Cursor.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href="#work"
              className="inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 text-sm font-medium text-accent-foreground transition-transform active:scale-[0.98]"
            >
              View Work
              <ArrowRight size={16} weight="bold" />
            </a>
            <a
              href="#contact"
              className="inline-flex items-center rounded-full border border-border px-6 py-3 text-sm font-medium transition-colors hover:border-accent hover:text-accent"
            >
              Contact
            </a>
          </div>
        </div>

        <div className="relative hidden lg:col-span-5 lg:block">
          <div className="relative mx-auto aspect-[4/5] w-full max-w-sm overflow-hidden rounded-2xl border border-border shadow-2xl shadow-black/10">
            <Image
              src="/images/carl-mayorga.jpg"
              alt="Carl Anthony Mayorga"
              fill
              sizes="384px"
              quality={90}
              className="object-cover object-[50%_18%]"
              priority
            />
          </div>
        </div>
      </div>
    </section>
  );
}
