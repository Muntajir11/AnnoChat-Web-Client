import Image from "next/image"
import Link from "next/link"
import { MessageSquare, Video, Shield, Zap, Download } from "lucide-react"
import OnlineBadge from "./components/online-badge"

const PLAY_STORE_URL = "https://play.google.com/store/apps/details?id=com.annochat"

const steps = [
  {
    icon: Zap,
    title: "Press Find",
    body: "You're matched with a random person, usually within seconds.",
  },
  {
    icon: MessageSquare,
    title: "Talk by text or video",
    body: "Messages go straight between your browsers when possible, and through our server only as a fallback.",
  },
  {
    icon: Shield,
    title: "Stay anonymous",
    body: "No account, no profile, no chat history. Leave whenever you like and find someone new.",
  },
]

const rules = [
  "Be respectful.",
  "Don't share personal information: yours or anyone else's.",
  "No harassment, hate speech or bullying.",
  "No explicit or sexual content.",
  "No spam or flooding the chat.",
  "You must be 18 or older.",
]

export default function HomePage() {
  return (
    <div className="min-h-[100dvh] bg-neutral-950 text-neutral-100">
      <header className="sticky top-0 z-10 border-b border-white/10 bg-neutral-950/85 backdrop-blur">
        <nav className="mx-auto flex max-w-5xl items-center justify-between gap-4 px-5 py-3">
          <Link href="/" className="flex items-center gap-2 font-semibold">
            <Image src="/logo.png" alt="" width={28} height={28} className="rounded-md" priority />
            AnnoChat
          </Link>
          <div className="flex items-center gap-2 text-sm">
            <a
              href={PLAY_STORE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden rounded-full px-3 py-2 text-neutral-300 hover:text-white sm:inline-block"
            >
              Android app
            </a>
            <Link href="/chat" className="rounded-full bg-white px-4 py-2 font-medium text-neutral-950 hover:bg-neutral-200">
              Start chatting
            </Link>
          </div>
        </nav>
      </header>

      <main>
        <section className="mx-auto grid max-w-5xl items-center gap-12 px-5 pb-16 pt-14 md:grid-cols-[1.15fr_1fr] md:pt-24">
          <div>
            <OnlineBadge />
            <h1 className="mt-5 text-4xl font-semibold leading-[1.1] tracking-tight sm:text-5xl">
              Talk to a stranger.
              <br />
              <span className="text-neutral-400">No account, no history.</span>
            </h1>
            <p className="mt-5 max-w-md text-lg leading-relaxed text-neutral-300">
              AnnoChat pairs you with a random person for a text or video chat. Say hi, or skip to the next one.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/chat"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-500 px-6 py-3.5 font-medium text-neutral-950 hover:bg-emerald-400"
              >
                <MessageSquare className="h-5 w-5" aria-hidden /> Text chat
              </Link>
              <Link
                href="/video"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/15 px-6 py-3.5 font-medium hover:bg-white/5"
              >
                <Video className="h-5 w-5" aria-hidden /> Video chat
              </Link>
            </div>
            <p className="mt-4 text-sm text-neutral-500">
              18+ only. By chatting you agree to the{" "}
              <a href="#rules" className="underline underline-offset-2 hover:text-neutral-300">
                rules
              </a>
              .
            </p>
          </div>

          <div aria-hidden className="mx-auto w-full max-w-sm rounded-2xl border border-white/10 bg-neutral-900 p-4">
            <div className="flex items-center justify-between border-b border-white/10 pb-3 text-sm">
              <span className="font-medium text-emerald-400">Matched</span>
              <span className="text-neutral-500">Stranger is typing…</span>
            </div>
            <div className="space-y-3 py-4 text-[15px]">
              <p className="w-fit max-w-[80%] rounded-2xl rounded-bl-md bg-neutral-800 px-4 py-2.5">hey! where are you from?</p>
              <p className="ml-auto w-fit max-w-[80%] rounded-2xl rounded-br-md bg-emerald-600 px-4 py-2.5 text-white">
                guess 👀
              </p>
              <p className="w-fit max-w-[80%] rounded-2xl rounded-bl-md bg-neutral-800 px-4 py-2.5">
                somewhere it&apos;s 3am, judging by that reply
              </p>
            </div>
            <div className="rounded-full bg-neutral-800 px-4 py-2.5 text-sm text-neutral-500">Type a message…</div>
          </div>
        </section>

        <section className="border-t border-white/10">
          <div className="mx-auto max-w-5xl px-5 py-16">
            <h2 className="text-2xl font-semibold tracking-tight">How it works</h2>
            <ol className="mt-8 grid gap-8 sm:grid-cols-3">
              {steps.map(({ icon: Icon, title, body }) => (
                <li key={title}>
                  <Icon className="h-6 w-6 text-emerald-400" aria-hidden />
                  <h3 className="mt-3 font-medium">{title}</h3>
                  <p className="mt-1.5 leading-relaxed text-neutral-400">{body}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section id="rules" className="scroll-mt-20 border-t border-white/10">
          <div className="mx-auto grid max-w-5xl gap-8 px-5 py-16 md:grid-cols-2">
            <div>
              <h2 className="text-2xl font-semibold tracking-tight">The rules</h2>
              <p className="mt-3 leading-relaxed text-neutral-400">
                Keep it decent. If someone breaks these, use the flag button in the chat to report them, then leave.
              </p>
            </div>
            <ul className="space-y-3">
              {rules.map((rule) => (
                <li key={rule} className="flex gap-3 text-neutral-200">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-400" aria-hidden />
                  {rule}
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="border-t border-white/10">
          <div className="mx-auto flex max-w-5xl flex-col items-start justify-between gap-6 px-5 py-14 sm:flex-row sm:items-center">
            <div>
              <h2 className="text-2xl font-semibold tracking-tight">On Android?</h2>
              <p className="mt-2 text-neutral-400">The app has the same chat, plus notifications when you get matched.</p>
            </div>
            <a
              href={PLAY_STORE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-white/15 px-5 py-3 font-medium hover:bg-white/5"
            >
              <Download className="h-5 w-5" aria-hidden /> Get it on Google Play
            </a>
          </div>
        </section>
      </main>

      <footer className="border-t border-white/10">
        <div className="mx-auto flex max-w-5xl flex-col gap-4 px-5 py-8 text-sm text-neutral-500 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} AnnoChat</p>
          <div className="flex flex-wrap gap-x-5 gap-y-2">
            <Link href="/privacy" className="hover:text-neutral-300">
              Privacy
            </Link>
            <a href="mailto:support@annnochat.me" className="hover:text-neutral-300">
              Contact
            </a>
            <a href="https://x.com/MuntajirGazi" target="_blank" rel="noopener noreferrer" className="hover:text-neutral-300">
              X
            </a>
            <a
              href="https://www.linkedin.com/in/munta-jir-30737a230/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-neutral-300"
            >
              LinkedIn
            </a>
          </div>
        </div>
      </footer>
    </div>
  )
}
