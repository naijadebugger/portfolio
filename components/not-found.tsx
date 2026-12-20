import Link from 'next/link'
import { BrandLogo } from '@/components/brand-logo'

export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center px-6 text-center">
      <BrandLogo className="mb-8 h-24 w-24 sm:h-28 sm:w-28" mode="expressive" />

      <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">
        <span aria-hidden="true">/</span>404 — Page not found
      </p>

      <h1 className="mt-4 max-w-md font-serif text-4xl leading-tight text-balance sm:text-5xl">
        Looks like something crawled into the wrong route.
      </h1>

      <Link
        href="/"
        className="mt-8 inline-flex items-center gap-2 rounded-md border border-border bg-card px-5 py-2.5 text-sm font-medium transition-colors hover:border-muted-foreground/50 hover:text-foreground"
      >
        ← Back to home
      </Link>
    </main>
  )
}