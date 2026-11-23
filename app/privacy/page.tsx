import type { Metadata } from "next"
import Link from "next/link"

export const metadata: Metadata = {
  title: "Privacy policy — AnnoChat",
  description: "How AnnoChat and YouTube Factory handle information.",
}

export default function PrivacyPage() {
  return (
    <main className="min-h-screen bg-black text-white">
      <article className="mx-auto max-w-2xl px-6 py-16">
        <p className="text-sm text-neutral-400">
          <Link href="/" className="underline">
            AnnoChat
          </Link>
        </p>
        <h1 className="mt-6 text-3xl font-semibold">Privacy policy</h1>
        <p className="mt-2 text-sm text-neutral-400">23 November 2026</p>

        <div className="mt-8 space-y-8 text-neutral-200 leading-relaxed">
          <section>
            <h2 className="text-xl font-medium text-white">Who runs this</h2>
            <p className="mt-2">
              AnnoChat at annnochat.me, and the YouTube Factory app that asks for access to a YouTube channel, are
              operated by the same person. Questions go to{" "}
              <a className="underline" href="mailto:muntajirwork11@gmail.com">
                muntajirwork11@gmail.com
              </a>
              .
            </p>
          </section>

          <section>
            <h2 className="text-xl font-medium text-white">AnnoChat</h2>
            <p className="mt-2">
              AnnoChat matches you with another person for a text or video conversation. You do not create an account.
              Do not send your name, phone number, or other identity in a chat. Messages and video are used only to
              carry that conversation. They are not sold.
            </p>
            <p className="mt-2">
              If analytics is turned on for the website, Google Analytics receives standard visit data such as pages
              and browser type. That data is used to see whether the site is working.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-medium text-white">YouTube Factory</h2>
            <p className="mt-2">
              YouTube Factory is a private tool for the channel owner. When you connect a YouTube channel, Google
              shares that channel’s upload permission and analytics with the app. The app uses them to upload videos,
              set titles and privacy, and read view counts for that same channel.
            </p>
            <p className="mt-2">
              The app does not use that access on anyone else’s channel, and it does not sell YouTube data. You can
              disconnect the app at any time from your Google Account under Security, then Third-party access.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-medium text-white">Contact</h2>
            <p className="mt-2">
              Email{" "}
              <a className="underline" href="mailto:muntajirwork11@gmail.com">
                muntajirwork11@gmail.com
              </a>{" "}
              to ask what is stored or to request a deletion.
            </p>
          </section>
        </div>
      </article>
    </main>
  )
}
