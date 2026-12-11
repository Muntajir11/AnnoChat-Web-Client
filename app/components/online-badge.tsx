"use client"

import { useOnlineCount } from "../hooks/useOnlineCount"

/** Live count from the server. Shows nothing made-up while it loads. */
export default function OnlineBadge() {
  const { online, status } = useOnlineCount()
  if (status !== "ready" || online < 1) return null
  return (
    <span className="inline-flex items-center gap-2 font-semibold text-ink">
      <span className="h-2 w-2 rounded-full bg-live" aria-hidden />
      {online.toLocaleString()} {online === 1 ? "person" : "people"} online now
    </span>
  )
}
