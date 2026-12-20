import { ArrowUpRight } from 'lucide-react'
import { projects } from '@/lib/content'
import { cn } from '@/lib/utils'
import { Reveal } from './reveal'
import { PlaceholderTag, Section } from './section'

export function Work() {
  return (
    <Section
      id="work"
      label="work"
      title={<>Selected work</>}
      intro="A small, honest selection - things I have built, and space for what comes next."
    >
      <ol className="flex flex-col">
        {projects.map((project, i) => (
          <li key={`${project.title}-${i}`}>
            <Reveal delay={i * 80}>
              <article
                className={cn(
                  'group grid gap-4 border-b border-border py-8 transition-colors first:pt-0 md:grid-cols-8 md:gap-6',
                  project.placeholder && 'opacity-70',
                )}
              >
                <p className="text-sm tabular-nums text-muted-foreground md:col-span-1 md:pt-2">
                  {project.year}
                </p>
                <div className="flex flex-col gap-4 md:col-span-7">
                  <div className="flex flex-wrap items-center gap-3">
                    <h3 className="font-serif text-3xl leading-tight transition-transform duration-500 group-hover:translate-x-1 md:text-4xl">
                      {project.title}
                    </h3>
                    {project.placeholder ? <PlaceholderTag /> : null}
                  </div>
                  <p className="max-w-xl leading-relaxed text-pretty text-muted-foreground">
                    {project.summary}
                  </p>
                  <div className="flex flex-wrap items-center justify-between gap-4">
                    <ul className="flex flex-wrap gap-2" aria-label="Tech stack">
                      {project.stack.map((tech) => (
                        <li
                          key={tech}
                          className="rounded-sm border border-border px-2 py-1 text-xs text-muted-foreground"
                        >
                          {tech}
                        </li>
                      ))}
                    </ul>
                    {project.links.length > 0 ? (
                      <div className="flex gap-4">
                        {project.links.map((link) => (
                          <a
                            key={link.href}
                            href={link.href}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1 text-sm underline-offset-4 hover:underline"
                          >
                            {link.label}
                            <ArrowUpRight className="size-3.5" aria-hidden="true" />
                          </a>
                        ))}
                      </div>
                    ) : null}
                  </div>
                </div>
              </article>
            </Reveal>
          </li>
        ))}
      </ol>
    </Section>
  )
}
