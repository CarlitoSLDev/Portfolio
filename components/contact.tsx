import { EnvelopeSimple, MapPin, Phone } from "@phosphor-icons/react/dist/ssr";
import { site } from "@/lib/content";
import { ContactForm } from "@/components/contact-form";
import { Reveal } from "@/components/reveal";

export function Contact() {
  return (
    <section id="contact" className="mx-auto max-w-6xl px-6 py-16 md:py-24">
      <Reveal className="grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <h2 className="text-3xl font-semibold tracking-tight">
            Let&apos;s talk
          </h2>
          <p className="mt-4 max-w-[50ch] text-base leading-relaxed text-muted">
            Open to IT/networking roles, AI-assisted development work, or
            just a conversation about what I&apos;m building.
          </p>

          <ul className="mt-8 flex flex-col gap-4">
            <li className="flex items-center gap-3 text-sm">
              <EnvelopeSimple size={18} className="text-accent" />
              <a href={`mailto:${site.email}`} className="hover:text-accent">
                {site.email}
              </a>
            </li>
            <li className="flex items-center gap-3 text-sm text-muted">
              <Phone size={18} className="text-accent" />
              {site.phone}
            </li>
            <li className="flex items-center gap-3 text-sm text-muted">
              <MapPin size={18} className="text-accent" />
              {site.location}
            </li>
          </ul>
        </div>

        <div className="lg:col-span-7">
          <ContactForm />
        </div>
      </Reveal>
    </section>
  );
}
