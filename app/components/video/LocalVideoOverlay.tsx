"use client"

import { useEffect, useRef, useState, type PointerEvent } from "react"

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

/** Your camera in a small, draggable window over the stranger's video. */
export function LocalVideoOverlay({ stream }: { stream: MediaStream | null }) {
  const [pos, setPos] = useState({ x: 14, y: 124 })
  const drag = useRef<{ x: number; y: number; px: number; py: number } | null>(null)

  function onPointerDown(e: PointerEvent<HTMLDivElement>) {
    drag.current = { x: pos.x, y: pos.y, px: e.clientX, py: e.clientY }
    e.currentTarget.setPointerCapture(e.pointerId)
  }

  function onPointerMove(e: PointerEvent<HTMLDivElement>) {
    if (!drag.current) return
    setPos({
      x: Math.max(0, drag.current.x + (drag.current.px - e.clientX)),
      y: Math.max(0, drag.current.y + (drag.current.py - e.clientY)),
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
    >
      <StreamVideo stream={stream} mirrored muted className="h-full w-full" />
    </div>
  )
}
