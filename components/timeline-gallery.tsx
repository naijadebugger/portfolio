'use client'

import { useState } from 'react'
import { type TimelineImage } from '@/lib/content'

export function TimelineGallery({ images }: { images: TimelineImage[] }) {
  const [index, setIndex] = useState(0)

  if (!images.length) return null

  const total = images.length
  const current = images[index] ?? images[0]
  const isVideo =
    current.type === 'video' || /\.(mp4|webm|mov)$/i.test(current.src)
  const isContain = current.fit === 'contain'

  const prev = () => setIndex((i) => (i - 1 + total) % total)
  const next = () => setIndex((i) => (i + 1) % total)

  return (
    <figure className="group overflow-hidden rounded-md border border-border bg-card">
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-black">
        {isVideo ? (
          <video
            key={current.src}
            src={current.src}
            poster={current.poster}
            controls
            playsInline
            preload="metadata"
            aria-label={current.alt}
            className="h-full w-full object-cover"
          />
        ) : (
          <img
            key={current.src}
            src={current.src}
            alt={current.alt}
            loading="lazy"
            className={
              isContain
                ? 'h-full w-full object-contain'
                : 'h-full w-full object-cover transition-transform duration-500 group-hover:scale-105'
            }
          />
        )}

        {total > 1 && (
          <>
            <button
              type="button"
              onClick={prev}
              aria-label="Previous media"
              className="absolute left-2 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full bg-black/60 text-lg leading-none text-white backdrop-blur-sm transition hover:bg-black/80"
            >
              ‹
            </button>
            <button
              type="button"
              onClick={next}
              aria-label="Next media"
              className="absolute right-2 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full bg-black/60 text-lg leading-none text-white backdrop-blur-sm transition hover:bg-black/80"
            >
              ›
            </button>
          </>
        )}
      </div>

      {(current.caption || total > 1) && (
        <figcaption className="flex items-center justify-between gap-3 px-3.5 py-2.5 text-xs text-muted-foreground">
          <span className="min-w-0 leading-snug">
            {current.caption ?? ''}
          </span>

          {total > 1 && (
            <div className="flex shrink-0 items-center gap-2">
              <div className="flex items-center gap-1">
                {images.map((item, i) => (
                  <button
                    key={item.src}
                    type="button"
                    onClick={() => setIndex(i)}
                    aria-label={`View slide ${i + 1}`}
                    className={`h-1.5 rounded-full transition-all ${
                      i === index
                        ? 'w-4 bg-foreground'
                        : 'w-1.5 bg-muted-foreground/40 hover:bg-muted-foreground'
                    }`}
                  />
                ))}
              </div>
              <span className="tabular-nums opacity-70">
                {index + 1}/{total}
              </span>
            </div>
          )}
        </figcaption>
      )}
    </figure>
  )
}