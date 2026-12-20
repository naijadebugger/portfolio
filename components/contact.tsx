import { ArrowUpRight, ArrowUp } from 'lucide-react'
import { profile, socials } from '@/lib/content'
import { BrandLogo } from './brand-logo'
import { Reveal } from './reveal'

export function Contact() {
  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="border-t border-border px-5 py-24 md:px-10 md:py-32"
    >
      <div className="mx-auto flex max-w-6xl flex-col gap-12">
        <Reveal>
          <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">
            <span aria-hidden="true">/</span>contact
          </p>
          <h2
            id="contact-title"
            className="mt-6 max-w-4xl font-serif text-5xl leading-[1.05] text-balance md:text-7xl"
          >
            I&apos;m open to opportunities to build, contribute, collaborate and make a difference.
          </h2>
          <div className="mt-8 flex max-w-2xl flex-col gap-5 text-lg leading-relaxed text-muted-foreground md:text-xl">
            <p>
              Whether it&apos;s a software engineering role, an internship, a meaningful project, a
              volunteer initiative, a tech talk or a conversation about using technology for positive
              change, I&apos;d be glad to connect.
            </p>
            <p>
              Open to remote, hybrid and on-site opportunities, collaborations and community-driven
              initiatives.
            </p>
          </div>
        </Reveal>

        <Reveal delay={100}>
          <a
            href={`mailto:${profile.email}`}
            className="group flex items-center justify-between gap-4 border-y border-border py-6 transition-colors hover:bg-accent md:px-2"
          >
            <span className="font-serif text-3xl break-all md:text-5xl">{profile.email}</span>
            <ArrowUpRight
              className="size-6 shrink-0 transition-transform group-hover:-translate-y-1 group-hover:translate-x-1 md:size-8"
              aria-hidden="true"
            />
          </a>
        </Reveal>

        <Reveal delay={160}>
          <ul className="flex flex-wrap gap-x-8 gap-y-3">
            {socials.map((social) => (
              <li key={social.label}>
                <a
                  href={social.href}
                  className="inline-flex items-center gap-1 text-muted-foreground transition-colors hover:text-foreground"
                >
                  {social.label}
                  <ArrowUpRight className="size-3.5" aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  )
}

export function SiteFooter() {
  return (
    <footer className="border-t border-border px-5 py-10 md:px-10">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <div className="space-y-3">
            <a
              href="#top"
              className="group inline-flex items-center gap-2 text-sm font-semibold tracking-tight transition-opacity hover:opacity-80"
            >
              <BrandLogo className="h-7 w-7" mode="hover" />
              <span>{profile.brand}</span>
            </a>

            <h2 className="font-serif text-4xl leading-none tracking-tight md:text-6xl">
              Still building.
            </h2>

            <p className="max-w-md text-sm leading-relaxed text-muted-foreground">
              Exploring the web, backend systems and AI -
              one project at a time.
            </p>
          </div>

          <a
            href="#top"
            className="group inline-flex w-fit items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
          >
            Back to top
            <ArrowUp
              size={15}
              className="transition-transform group-hover:-translate-y-1"
              aria-hidden="true"
            />
          </a>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-border pt-5 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {profile.name}
          </p>

          <p>
            {profile.location}
          </p>

          <a
            href="#contact"
            className="inline-flex items-center gap-1 transition-colors hover:text-foreground"
          >
            Get in touch
            <ArrowUpRight size={12} aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  )
}