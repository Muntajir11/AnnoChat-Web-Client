"use client"

import { useEffect, useRef, useState } from "react"

/** A blank speech-bubble avatar: strangers have no face or name until they share one. */
export function StrangerAvatar({ className = "" }: { className?: string }) {
  return <div aria-hidden className={`h-[42px] w-[42px] shrink-0 rounded-[14px_14px_14px_4px] bg-white ${className}`} />
}

/** Shown only when the connection to the server drops. */
export function ConnectionBanner({ status, onReconnect }: { status: string; onReconnect: () => void }) {
  if (status !== "closed" && status !== "reconnecting") return null
  return (
    <div role="status" className="flex items-center justify-center gap-3 bg-sea-deep px-4 py-2 text-sm text-foam">
      {status === "reconnecting" ? "Lost connection. Reconnecting…" : "You're offline."}
      <button type="button" onClick={onReconnect} className="tap rounded-lg px-2 py-1 font-semibold text-lemon">
        Reconnect
      </button>
    </div>
  )
}

const REASONS = [
  ["spam", "Spam or ads"],
  ["sexual", "Sexual content"],
  ["harassment", "Harassment or hate"],
  ["underage", "Seems under 18"],
  ["other", "Something else"],
] as const

/** Bottom sheet: pick a reason, then report and move on in one tap. */
export function ReportSheet({ onReport, onCancel }: { onReport: (reason: string) => void; onCancel: () => void }) {
  const ref = useRef<HTMLDialogElement>(null)
  const [reason, setReason] = useState<string>("")

  useEffect(() => {
    const d = ref.current
    if (d && !d.open) d.showModal()
  }, [])

  return (
    <dialog
      ref={ref}
      aria-labelledby="report-title"
      onCancel={(e) => {
        e.preventDefault()
        onCancel()
      }}
      onClick={(e) => {
        if (e.target === ref.current) onCancel()
      }}
      className="mx-auto mt-auto mb-0 w-full max-w-lg rounded-t-[30px] bg-sea-1 p-0 text-white backdrop:bg-sea-deep/70 sm:mb-auto sm:rounded-[30px]"
    >
      <form
        method="dialog"
        className="px-5 pt-3 pb-[max(26px,env(safe-area-inset-bottom))]"
        onSubmit={(e) => {
          e.preventDefault()
          if (reason) onReport(reason)
        }}
      >
        <div aria-hidden className="mx-auto mb-[18px] h-[5px] w-10 rounded bg-white/15 sm:hidden" />
        <h2 id="report-title" className="font-display text-[30px] leading-[1.05] font-extrabold">
          Report this person
        </h2>
        <p className="mt-2 mb-1.5 text-[15px] leading-snug text-foam">
          We&apos;ll end the chat right away. They won&apos;t know it was you.
        </p>
        <fieldset>
          <legend className="sr-only">Reason</legend>
          {REASONS.map(([value, label]) => (
            <label key={value} className="flex cursor-pointer items-center gap-3 border-b border-white/12 px-1 py-3.5 text-base">
              <input
                type="radio"
                name="reason"
                value={value}
                checked={reason === value}
                onChange={() => setReason(value)}
                className="h-[22px] w-[22px] shrink-0 accent-white"
              />
              {label}
            </label>
          ))}
        </fieldset>
        <div className="mt-[18px] flex flex-col gap-2.5">
          <button type="submit" disabled={!reason} className="tap h-[60px] rounded-[20px] bg-white text-lg font-bold text-ink">
            Report and find someone new
          </button>
          <button
            type="button"
            onClick={onCancel}
            className="tap h-14 rounded-[20px] text-[17px] font-semibold shadow-[inset_0_0_0_1.5px_rgba(255,255,255,0.18)]"
          >
            Cancel
          </button>
        </div>
      </form>
    </dialog>
  )
}
