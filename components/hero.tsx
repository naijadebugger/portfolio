import { ArrowDownRight, ArrowUpRight } from 'lucide-react'
import { profile } from '@/lib/content'

export function Hero() {
  return (
    <section
      id="top"
      aria-labelledby="hero-title"
      className="flex min-h-[100svh] flex-col justify-end px-5 pb-12 pt-28 md:px-10 md:pb-16"
    >
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-10 md:gap-14">
        {/* Identity and location */}
        <div
          className="flex flex-wrap items-center gap-x-3 gap-y-2 text-xs uppercase tracking-[0.2em] text-muted-foreground animate-rise"
          style={{ animationDelay: '50ms' }}
        >
          <span className="text-foreground">{profile.brand}</span>
          <span aria-hidden="true">·</span>
          <span>{profile.location}</span>
          <span aria-hidden="true">·</span>
          <span>Computer Science Undergraduate</span>
        </div>

        {/* Name */}
        <h1
          id="hero-title"
          className="font-serif text-[clamp(3.75rem,16vw,11.5rem)] leading-[0.88] tracking-[-0.02em] md:text-[clamp(3.75rem,13vw,11.5rem)]"
        >
          <span className="block animate-rise" style={{ animationDelay: '150ms' }}>
            Chibuikem
          </span>
          <span className="block animate-rise" style={{ animationDelay: '280ms' }}>
            Victor <em className="text-muted-foreground">Ugwu</em>
          </span>
        </h1>

        {/* Introduction and actions */}
        <div className="grid gap-8 border-t border-border pt-8 md:grid-cols-12 md:gap-8">
          <div
            className="space-y-4 md:col-span-7 animate-rise"
            style={{ animationDelay: '420ms' }}
          >
            <p className="text-sm font-medium uppercase tracking-[0.16em] text-muted-foreground">
              Frontend Developer
              <span className="mx-2">·</span>
              Aspiring AI & Cloud Engineer
            </p>

            <p className="max-w-2xl text-lg leading-relaxed text-pretty md:text-xl">
              I'm a Computer Science undergraduate at the{' '}
              {profile.education.school}, with professional frontend development
              experience building responsive web applications. I'm expanding into
              backend engineering and AI/ML, with a growing interest in building
              intelligent applications and reliable cloud-based systems.
            </p>

            <p className="text-xs uppercase tracking-[0.18em] text-muted-foreground">
              Currently exploring: Backend · AI/ML · Cloud
            </p>
          </div>

          <div
            className="flex flex-col gap-3 sm:flex-row md:col-span-5 md:items-end md:justify-end animate-rise"
            style={{ animationDelay: '540ms' }}
          >
            <a
              href="#work"
              className="group inline-flex items-center justify-between gap-6 rounded-md bg-primary px-5 py-3.5 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
            >
              View selected work
              <ArrowDownRight
                className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5"
                aria-hidden="true"
              />
            </a>

            <a
              href="#contact"
              className="group inline-flex items-center justify-between gap-6 rounded-md border border-border px-5 py-3.5 text-sm font-medium transition-colors hover:border-foreground/40 hover:bg-accent"
            >
              Get in touch
              <ArrowUpRight
                className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}