"use client"

import { useEffect, useRef, type ReactNode } from "react"
import { cn } from "@/lib/utils"

/**
 * Runs the CSS animations inside it (e.g. `.ken-burns`) only while it is on
 * screen, so slow ambient motion never costs anything out of view.
 */
export function InViewMotion({ children, className }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(([entry]) => {
      el.dataset.motion = entry.isIntersecting ? "running" : "paused"
    })
    io.observe(el)
    return () => io.disconnect()
  }, [])

  return (
    <div ref={ref} data-motion="paused" className={className}>
      {children}
    </div>
  )
}

/**
 * Muted background video that downloads and plays only once it nears the
 * viewport, and pauses when it leaves. A plain `autoPlay` video starts
 * downloading on page load even far below the fold. Visitors who prefer reduced
 * motion get the poster image only.
 */
export function LazyVideo({
  src,
  poster,
  label,
  className,
}: {
  src: string
  poster: string
  label: string
  className?: string
}) {
  const ref = useRef<HTMLVideoElement>(null)

  useEffect(() => {
    const video = ref.current
    if (!video || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          if (!video.src) video.src = src
          video.play().catch(() => {})
        } else {
          video.pause()
        }
      },
      { rootMargin: "200px 0px" },
    )
    io.observe(video)
    return () => io.disconnect()
  }, [src])

  return (
    <video
      ref={ref}
      className={cn("h-full w-full object-cover", className)}
      muted
      loop
      playsInline
      preload="none"
      poster={poster}
      aria-label={label}
    />
  )
}
