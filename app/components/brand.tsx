import Link from "next/link"

/** The AnnoChat mark: a lemon speech bubble that says "hi". */
export function Mark({ size = 40, className = "" }: { size?: number; className?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" aria-hidden className={`shrink-0 ${className}`}>
      <path
        d="M8 4h32a6 6 0 0 1 6 6v20a6 6 0 0 1-6 6H22l-10 8v-8H8a6 6 0 0 1-6-6V10a6 6 0 0 1 6-6z"
        fill="var(--color-lemon)"
      />
      <text
        x="24"
        y="27"
        textAnchor="middle"
        fontFamily="'Baloo 2', sans-serif"
        fontWeight="800"
        fontSize="20"
        fill="var(--color-ink)"
      >
        hi
      </text>
    </svg>
  )
}

export function HomeLink({ size = 40 }: { size?: number }) {
  return (
    <Link href="/" className="tap flex items-center gap-2.5 rounded-xl">
      <Mark size={size} />
      <span className="font-display text-[26px] leading-none font-extrabold sm:text-3xl">AnnoChat</span>
    </Link>
  )
}

const CYCLE = ["hi", "hola", "नमस्ते", "salut", "안녕", "hey"]

/** The lemon bubble that cycles greetings while we look for a match. */
export function GreetingBubble({ still = false }: { still?: boolean }) {
  return (
    <div
      aria-hidden
      className="relative h-[150px] w-[260px] rounded-[48px_48px_48px_14px] bg-lemon font-display text-[64px] leading-none font-extrabold text-ink"
    >
      {still ? (
        <span className="absolute inset-0 flex items-center justify-center">hi</span>
      ) : (
        <div className="cycle">
          {CYCLE.map((g) => (
            <span key={g} className="absolute inset-0 flex items-center justify-center">
              {g}
            </span>
          ))}
        </div>
      )}
    </div>
  )
}
