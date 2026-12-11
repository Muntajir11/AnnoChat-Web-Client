"use client"

import { useEffect, useRef, useState, type PointerEvent } from "react"

// Keep the self view this far from the sides, above the call controls and below the top bar.
const EDGE = 12
const BOTTOM = 100
const TOP = 76
const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v))

/** A video element bound to a stream. Your own camera is mirrored, like a mirror. */
export function StreamVideo({
  stream,
  mirrored = false,
  muted = false,
  className = "",
}: {
  stream: MediaStream | null
  mirrored?: boolean
  muted?: boolean
  className?: string
}) {
  const ref = useRef<HTMLVideoElement>(null)
  useEffect(() => {
    if (ref.current) ref.current.srcObject = stream
  }, [stream])
  return (
    <video
      ref={ref}
      autoPlay
      playsInline
      muted={muted}
      className={`object-cover ${className}`}
      style={mirrored ? { transform: "scaleX(-1)" } : undefined}
    />
  )
}

/** Your camera in a small, draggable window over the stranger's video. It stays on screen,
 *  clear of the top bar and the call controls. */
export function LocalVideoOverlay({ stream }: { stream: MediaStream | null }) {
  const [pos, setPos] = useState({ x: 14, y: 124 })
  const drag = useRef<{ x: number; y: number; px: number; py: number; maxX: number; maxY: number } | null>(null)

  function onPointerDown(e: PointerEvent<HTMLDivElement>) {
    const el = e.currentTarget
    const box = el.offsetParent as HTMLElement | null
    const maxX = Math.max(EDGE, (box?.clientWidth ?? window.innerWidth) - el.offsetWidth - EDGE)
    const maxY = Math.max(BOTTOM, (box?.clientHeight ?? window.innerHeight) - el.offsetHeight - TOP)
    drag.current = { x: pos.x, y: pos.y, px: e.clientX, py: e.clientY, maxX, maxY }
    el.setPointerCapture(e.pointerId)
  }

  function onPointerMove(e: PointerEvent<HTMLDivElement>) {
    const d = drag.current
    if (!d) return
    setPos({
      x: clamp(d.x + (d.px - e.clientX), EDGE, d.maxX),
      y: clamp(d.y + (d.py - e.clientY), BOTTOM, d.maxY),
    })
  }

  if (!stream) return null
  return (
    <div
      className="absolute z-20 h-[150px] w-[108px] cursor-move touch-none overflow-hidden rounded-[20px] shadow-[0_0_0_3px_var(--color-lemon)] sm:h-[200px] sm:w-[150px]"
      style={{ right: pos.x, bottom: pos.y }}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={() => (drag.current = null)}
      onPointerCancel={() => (drag.current = null)}
    >
      <StreamVideo stream={stream} mirrored muted className="h-full w-full" />
    </div>
  )
}
