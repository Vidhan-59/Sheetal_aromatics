"use client"

import { useEffect, useRef, useState, type ReactNode } from "react"
import { Pause, Play } from "lucide-react"

import { cn } from "@/lib/utils"

/**
 * Runs the CSS animations inside it (e.g. `.ken-burns`) only while it is on
 * screen, so they are seen and never cost anything out of view.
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
 * motion see the poster image until they press play. It loops, so it needs the
 * pause button (WCAG 2.2.2); the parent must be `relative`.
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
  /** Stopped by the visitor (or by their reduced-motion setting): scrolling does not start it again. */
  const stopped = useRef(false)
  /** null until this script runs: without it the button would do nothing, so it is not shown. */
  const [playing, setPlaying] = useState<boolean | null>(null)

  function play() {
    const video = ref.current
    if (!video) return
    if (!video.src) video.src = src
    video.play().catch(() => {})
  }

  useEffect(() => {
    const video = ref.current
    if (!video) return
    setPlaying(false)
    stopped.current = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) video.pause()
        else if (!stopped.current) {
          if (!video.src) video.src = src
          video.play().catch(() => {})
        }
      },
      { rootMargin: "200px 0px" },
    )
    io.observe(video)
    return () => io.disconnect()
  }, [src])

  return (
    <>
      <video
        ref={ref}
        className={cn("h-full w-full object-cover", className)}
        muted
        loop
        playsInline
        preload="none"
        poster={poster}
        aria-label={label}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
      />
      {playing !== null && (
        <button
          type="button"
          aria-label={playing ? "Pause video" : "Play video"}
          data-no-print=""
          onClick={() => {
            stopped.current = playing
            if (playing) ref.current?.pause()
            else play()
          }}
          className="on-dark btn btn-icon absolute right-3 top-3 z-10 rounded-full bg-forest-950/70 text-white hover:bg-forest-950/90 sm:right-5 sm:top-5"
        >
          {playing ? <Pause aria-hidden="true" /> : <Play aria-hidden="true" />}
        </button>
      )}
    </>
  )
}
