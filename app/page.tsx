import Link from "next/link"
import { HomeLink } from "./components/brand"
import OnlineBadge from "./components/online-badge"

const PLAY_STORE_URL = "https://play.google.com/store/apps/details?id=com.annochat"

// Ways to say hello, with a size for each so the wall feels hand-set rather than gridded.
const GREETINGS: [string, number][] = [
  ["hi", 64], ["hola", 40], ["नमस्ते", 52], ["bonjour", 34], ["مرحبا", 46], ["こんにちは", 30], ["hey", 58], ["ciao", 38],
  ["olá", 44], ["안녕", 32], ["привет", 50], ["salaam", 36], ["hallo", 42], ["merhaba", 60], ["yo", 30], ["sawubona", 40],
  ["你好", 48], ["salut", 34], ["hej", 56], ["kumusta", 36], ["jambo", 44], ["வணக்கம்", 38], ["halo", 50], ["sup", 32],
  ["ahoj", 46], ["ola", 40], ["heyy", 54], ["namaskar", 36], ["hello", 62], ["szia", 34], ["γεια", 42], ["shalom", 48],
]
const LIT = new Set(["hi", "नमस्ते", "hola", "안녕"])

const STEPS = [
  { title: "Choose text or video", body: "No sign-up and no name. Just pick how you want to talk." },
  { title: "Get matched", body: "We connect you with a random person who's online right now, usually within seconds." },
  {
    title: "Say hi, or tap Next",
    body: "Enjoying it? Keep talking. Not your vibe? Tap Next to meet someone else. Chats are never saved.",
  },
]

const RULES = [
  "You must be 18 or older",
  "Be kind",
  "Keep personal info private",
  "No harassment or hate",
  "No sexual content",
  "No spam or ads",
]

function ChatIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z" />
    </svg>
  )
}

function VideoIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <rect x="2" y="6" width="14" height="12" rx="3" />
      <path d="M16 10l6-3v10l-6-3" />
    </svg>
  )
}

export default function HomePage() {
  const wall = GREETINGS.map(([g, size]) => (
    <span key={g} className={LIT.has(g) ? "lit" : undefined} style={{ fontSize: size }}>
      {g}
    </span>
  ))

  return (
    <div className="min-h-[100dvh] bg-sea text-white">
      <header className="mx-auto flex max-w-[1240px] flex-wrap items-center gap-3 px-5 py-5 sm:px-7">
        <HomeLink />
        <nav className="ml-auto flex gap-1 font-semibold">
          <a href="#rules" className="tap rounded-xl px-3.5 py-2.5">
            Rules
          </a>
          <a href="#android" className="tap hidden rounded-xl px-3.5 py-2.5 sm:block">
            Android app
          </a>
        </nav>
      </header>

      <main>
        <section className="relative overflow-hidden pt-4 pb-20 sm:pb-24">
          <div
            aria-hidden
            className="greetings absolute inset-0 flex flex-wrap content-start justify-center py-2 text-center font-display leading-none font-extrabold select-none"
          >
            {wall}
            {wall}
          </div>
          <div className="relative mx-auto mt-6 max-w-[620px] px-4 sm:mt-14 sm:px-5">
            <div className="rounded-[32px_32px_32px_10px] bg-white px-6 pt-8 pb-7 text-ink shadow-[0_24px_48px_-24px_rgba(7,48,56,0.5)] sm:rounded-[40px_40px_40px_12px] sm:px-10 sm:pt-10 sm:pb-9">
              <h1 className="font-display text-[clamp(44px,11vw,76px)] leading-[0.95] font-extrabold tracking-[-0.01em]">
                Say hi to a stranger.
              </h1>
              <p className="mt-4 max-w-[34ch] text-lg leading-normal text-card-text sm:text-[19px]">
                Free, anonymous text and video chat with random people. No sign-up, no names. You&apos;re talking to
                someone new in seconds.
              </p>
              <div className="mt-7 flex flex-col gap-2.5 sm:flex-row">
                <Link
                  href="/chat"
                  className="tap inline-flex h-[58px] items-center justify-center gap-2.5 rounded-[18px] bg-lemon px-6 text-lg font-bold text-ink"
                >
                  <ChatIcon />
                  Start text chat
                </Link>
                <Link
                  href="/video"
                  className="tap inline-flex h-[58px] items-center justify-center gap-2.5 rounded-[18px] bg-ink px-6 text-lg font-bold text-white"
                >
                  <VideoIcon />
                  Start video chat
                </Link>
              </div>
              <p className="mt-[18px] flex flex-wrap gap-x-4 gap-y-1.5 text-sm text-card-muted">
                <OnlineBadge />
                <span>
                  18+ only. By chatting you agree to the{" "}
                  <a href="#rules" className="text-ink underline underline-offset-2">
                    rules
                  </a>
                  .
                </span>
              </p>
            </div>
          </div>
        </section>

        <section className="bg-sea-deep">
          <div className="mx-auto max-w-[1240px] px-5 py-20 sm:px-7 sm:py-[88px]">
            <h2 className="font-display text-[40px] leading-none font-extrabold sm:text-[52px]">How it works</h2>
            <ol className="mt-10 grid gap-10 sm:grid-cols-3">
              {STEPS.map((s, i) => (
                <li key={s.title}>
                  <p className="font-display text-[44px] leading-none font-extrabold text-lemon" aria-hidden>
                    {i + 1}
                  </p>
                  <h3 className="mt-3 text-[21px] font-bold">{s.title}</h3>
                  <p className="mt-2 text-[17px] leading-relaxed text-foam">{s.body}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section id="rules" className="scroll-mt-4 bg-white text-ink">
          <div className="mx-auto flex max-w-[1240px] flex-wrap gap-12 px-5 py-20 sm:px-7 sm:py-[88px]">
            <div className="flex-[1_1_300px]">
              <h2 className="font-display text-[40px] leading-none font-extrabold sm:text-[52px]">House rules</h2>
              <p className="mt-4 max-w-[32ch] text-lg leading-relaxed text-card-text">
                Keep it friendly. If someone breaks these, tap the flag to report them. The chat ends right away.
              </p>
            </div>
            <ul className="grid flex-[1_1_460px] gap-x-8 sm:grid-cols-2">
              {RULES.map((r) => (
                <li key={r} className="border-b-2 border-rule py-4 text-lg font-semibold">
                  {r}
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section id="android" className="scroll-mt-4">
          <div className="mx-auto flex max-w-[1240px] flex-wrap items-center justify-between gap-7 px-5 py-20 sm:px-7">
            <div>
              <h2 className="font-display text-4xl leading-none font-extrabold sm:text-[44px]">Say hi from your phone</h2>
              <p className="mt-2.5 text-lg text-foam">
                The Android app has the same chats, plus a notification when you&apos;re matched.
              </p>
            </div>
            <a
              href={PLAY_STORE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="tap inline-flex h-14 items-center rounded-[18px] bg-lemon px-6 text-[17px] font-bold text-ink"
            >
              Get it on Google Play
            </a>
          </div>
        </section>
      </main>

      <footer className="border-t-2 border-white/15 text-foam">
        <div className="mx-auto flex max-w-[1240px] flex-wrap justify-between gap-4 px-5 py-6 text-[15px] font-medium sm:px-7">
          <span>© {new Date().getFullYear()} AnnoChat</span>
          <span className="flex flex-wrap gap-5">
            <Link href="/privacy" className="hover:text-white">
              Privacy
            </Link>
            <a href="mailto:support@annnochat.me" className="hover:text-white">
              Contact
            </a>
            <a href="https://x.com/MuntajirGazi" target="_blank" rel="noopener noreferrer" className="hover:text-white">
              X
            </a>
            <a
              href="https://www.linkedin.com/in/munta-jir-30737a230/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white"
            >
              LinkedIn
            </a>
          </span>
        </div>
      </footer>
    </div>
  )
}
