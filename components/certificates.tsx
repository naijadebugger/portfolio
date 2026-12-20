import { certifications } from '@/lib/content'

export function Certificates() {
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      {certifications.map((certificate) => (
        <article
          key={`${certificate.issuer}-${certificate.title}`}
          className="flex flex-col justify-between rounded-2xl border border-border bg-card p-5"
        >
          <div>
            <p className="text-xs uppercase tracking-[0.18em] text-muted-foreground">
              {certificate.year} · {certificate.issuer}
            </p>

            <h3 className="mt-3 text-lg font-medium">
              {certificate.title}
            </h3>

            {certificate.description && (
              <p className="mt-2 text-sm text-muted-foreground">
                {certificate.description}
              </p>
            )}
          </div>

          {certificate.credentialUrl && (
            <a
              href={certificate.credentialUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex w-fit items-center gap-2 text-sm underline underline-offset-4 transition-colors hover:text-muted-foreground"
            >
              View certificate
              <span aria-hidden="true">↗</span>
            </a>
          )}
        </article>
      ))}
    </div>
  )
}