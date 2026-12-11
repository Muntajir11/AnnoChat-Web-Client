"use client"

import { useOnlineCount } from "../hooks/useOnlineCount"

export default function OnlineBadge() {
  const { online, status } = useOnlineCount()
  return (
    <p className="inline-flex items-center gap-2 rounded-full border border-white/10 px-3 py-1 text-sm text-neutral-300">
      <span className="relative flex h-2 w-2" aria-hidden>
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60 motion-reduce:hidden" />
        <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
      </span>
      {status === "ready" ? `${online.toLocaleString()} online now` : "Anonymous text & video chat"}
    </p>
  )
}
