"use client"

import { useEffect, useRef, useState, type FormEvent } from "react"
import { useSignaling } from "../hooks/useSignaling"
import { usePeerChat } from "../hooks/usePeerChat"
import { MAX_INPUT_CHARS, MAX_RELAY_TEXT } from "../lib/protocol"
import { GreetingBubble } from "./brand"
import { BackIcon, FlagIcon, SendIcon } from "./icons"
import { ConnectionBanner, ReportSheet, StrangerAvatar } from "./chat-parts"

export default function RandomChat({ onBack }: { onBack: () => void }) {
  const [inputValue, setInputValue] = useState("")
  const [reporting, setReporting] = useState(false)
  const typingTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null)
  const inputRef = useRef<HTMLInputElement>(null)
  const messagesEndRef = useRef<HTMLDivElement>(null)
  const autoStarted = useRef(false)
  const signaling = useSignaling()
  const chat = usePeerChat({ send: signaling.send, onFrame: signaling.onFrame, mode: "text" })

  useEffect(() => {
    void signaling.connect("text")
    return () => signaling.disconnect()
    // eslint-disable-next-line react-hooks/exhaustive-deps -- connect once per mount
  }, [])

  // People came here from "Start text chat", so start looking as soon as we're connected.
  useEffect(() => {
    if (signaling.status === "ready" && !autoStarted.current) {
      autoStarted.current = true
      chat.find()
    }
  }, [signaling.status, chat])

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth", block: "end" })
  }, [chat.messages, chat.peerTyping])

  const ready = chat.matched && chat.transport !== "none"
  useEffect(() => {
    if (ready) inputRef.current?.focus()
  }, [ready])

  // Close the report sheet if the match ends underneath it (adjusting state during render).
  const [wasMatched, setWasMatched] = useState(chat.matched)
  if (wasMatched !== chat.matched) {
    setWasMatched(chat.matched)
    if (!chat.matched) setReporting(false)
  }

  const maxLen = chat.transport === "relay" ? MAX_RELAY_TEXT : MAX_INPUT_CHARS
  const messages = chat.messages.filter((m) => m.sender !== "system")
  const inConversation = chat.matched || chat.peerLeft

  const handleSend = (e: FormEvent) => {
    e.preventDefault()
    const text = inputValue.trim()
    if (!ready || !text) return
    chat.sendTyping(false)
    if (chat.sendMessage(text)) setInputValue("")
  }

  const leaveAndGoHome = () => {
    if (chat.matched) chat.leave()
    else if (chat.searching) chat.cancel()
    onBack()
  }

  const connection = (
    <ConnectionBanner status={signaling.status} onReconnect={() => void signaling.reconnect()} />
  )

  if (!inConversation) {
    const connecting = signaling.status !== "ready"
    return (
      <div className="flex h-[100dvh] flex-col bg-sea text-white">
        {connection}
        <div className="flex items-center px-3 pt-3">
          <button type="button" onClick={leaveAndGoHome} aria-label="Back to home" className="tap rounded-[14px] p-2.5">
            <BackIcon />
          </button>
        </div>
        <main className="flex flex-1 flex-col items-center px-6 pb-8 text-center">
          <div className="mt-[14vh]">
            <GreetingBubble still={!chat.searching} />
          </div>
          <h1 className="mt-11 font-display text-[40px] leading-none font-extrabold" aria-live="polite">
            {chat.searching ? "Finding someone…" : connecting ? "Connecting…" : "Ready when you are"}
          </h1>
          <p className="mt-3.5 max-w-sm text-[17px] text-foam">
            {chat.chatError ||
              signaling.error ||
              (chat.searching
                ? "This usually takes a few seconds."
                : "You'll be matched with one random person. Tap Next anytime to meet someone else.")}
          </p>
          <div className="mt-auto flex w-full max-w-sm flex-col gap-2.5 pt-10">
            {chat.searching ? (
              <button type="button" onClick={() => chat.cancel()} className="tap h-14 rounded-2xl text-[17px] font-semibold">
                Cancel
              </button>
            ) : (
              <button
                type="button"
                onClick={() => chat.find()}
                disabled={connecting}
                className="tap h-[60px] rounded-[20px] bg-lemon text-lg font-bold text-ink"
              >
                Find someone
              </button>
            )}
          </div>
        </main>
      </div>
    )
  }

  const statusText = chat.peerLeft
    ? "Left the chat"
    : chat.connectFailed
      ? "Couldn't connect"
      : chat.transport === "none"
        ? "Connecting…"
        : chat.peerTyping
          ? "Typing…"
          : "Online"

  return (
    <div className="flex h-[100dvh] flex-col overflow-hidden bg-sea text-white">
      {connection}
      <header className="border-b border-white/12">
        <div className="mx-auto flex max-w-2xl items-center gap-2.5 px-3 py-3">
          <button type="button" onClick={leaveAndGoHome} aria-label="Leave chat" className="tap shrink-0 rounded-[14px] p-2.5">
            <BackIcon />
          </button>
          <StrangerAvatar />
          <div className="min-w-0 flex-1">
            <h1 className="text-[17px] leading-tight font-bold">Stranger</h1>
            <p className="text-[13px] text-foam" aria-live="polite">
              {statusText}
            </p>
          </div>
          {chat.matched && (
            <button
              type="button"
              onClick={() => setReporting(true)}
              aria-label="Report this person"
              className="tap flex h-11 w-11 shrink-0 items-center justify-center rounded-[14px] bg-sea-1"
            >
              <FlagIcon />
            </button>
          )}
        </div>
      </header>

      <div className="min-h-0 flex-1 overflow-y-auto">
        <div className={`mx-auto flex max-w-2xl flex-col gap-2.5 px-3.5 py-[18px] ${chat.peerLeft ? "opacity-75" : ""}`}>
          <p className="mx-auto mb-1 text-[13px] text-foam">You&apos;re chatting with a random stranger</p>
          {chat.connectFailed && (
            <p className="mx-auto max-w-xs text-center text-sm text-foam">
              We couldn&apos;t connect you two. Tap Next to try someone else.
            </p>
          )}
          {messages.map((msg) =>
            msg.sender === "you" ? (
              <p
                key={msg.id}
                className="max-w-[78%] self-end rounded-[20px_20px_6px_20px] bg-lemon px-[15px] py-[11px] text-base leading-snug break-words whitespace-pre-wrap text-ink"
              >
                {msg.text}
              </p>
            ) : (
              <p
                key={msg.id}
                className="max-w-[78%] self-start rounded-[20px_20px_20px_6px] bg-sea-2 px-[15px] py-[11px] text-base leading-snug break-words whitespace-pre-wrap"
              >
                {msg.text}
              </p>
            ),
          )}
          {chat.peerTyping && chat.matched && (
            <div aria-label="Stranger is typing" className="flex gap-[5px] self-start rounded-[20px_20px_20px_6px] bg-sea-2 px-4 py-[13px]">
              <span className="h-[7px] w-[7px] rounded-full bg-white" />
              <span className="h-[7px] w-[7px] rounded-full bg-white/60" />
              <span className="h-[7px] w-[7px] rounded-full bg-white/30" />
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>
      </div>

      {chat.peerLeft ? (
        <div className="mx-auto w-full max-w-2xl px-3 pb-[max(26px,env(safe-area-inset-bottom))]">
          <div className="rounded-[28px] bg-sea-1 px-5 pt-[22px] pb-5" role="status">
            <h2 className="font-display text-[28px] leading-[1.05] font-extrabold">Stranger left the chat</h2>
            <p className="mt-2 mb-[18px] text-[15px] text-foam">That&apos;s how it goes. Someone new is a tap away.</p>
            <div className="flex flex-col gap-2.5 sm:flex-row">
              <button type="button" onClick={() => chat.find()} className="tap h-[60px] rounded-[20px] bg-lemon sm:flex-1 text-lg font-bold text-ink">
                Find someone new
              </button>
              <button
                type="button"
                onClick={onBack}
                className="tap h-14 rounded-[20px] text-[17px] sm:flex-1 font-semibold shadow-[inset_0_0_0_1.5px_rgba(255,255,255,0.18)] sm:h-[60px]"
              >
                Back to home
              </button>
            </div>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSend} className="border-t border-white/12">
          <div className="mx-auto flex max-w-2xl items-center gap-2 px-3 pt-2.5 pb-[max(14px,env(safe-area-inset-bottom))]">
            <button type="button" onClick={() => chat.next()} className="tap h-[52px] shrink-0 rounded-[18px] bg-white px-[18px] text-base font-bold text-ink">
              Next
            </button>
            <label className="flex h-[52px] min-w-0 flex-1 items-center rounded-[18px] bg-sea-1 px-4 focus-within:outline-3 focus-within:outline-offset-2 focus-within:outline-lemon">
              <span className="sr-only">Message</span>
              <input
                ref={inputRef}
                type="text"
                enterKeyHint="send"
                autoComplete="off"
                maxLength={maxLen}
                value={inputValue}
                onChange={(e) => {
                  setInputValue(e.target.value)
                  chat.sendTyping(true)
                  if (typingTimeoutRef.current) clearTimeout(typingTimeoutRef.current)
                  typingTimeoutRef.current = setTimeout(() => chat.sendTyping(false), 1500)
                }}
                placeholder={ready ? "Message" : "Connecting…"}
                disabled={!ready}
                className="w-full min-w-0 bg-transparent text-base text-white outline-none placeholder:text-mist focus-visible:outline-none disabled:cursor-not-allowed"
              />
            </label>
            <button
              type="submit"
              disabled={!ready || !inputValue.trim()}
              aria-label="Send message"
              className="tap flex h-[52px] w-[52px] shrink-0 items-center justify-center rounded-[18px] bg-lemon text-ink"
            >
              <SendIcon />
            </button>
          </div>
        </form>
      )}

      {reporting && (
        <ReportSheet
          onCancel={() => setReporting(false)}
          onReport={(reason) => {
            chat.report(reason)
            setReporting(false)
            chat.next()
          }}
        />
      )}
    </div>
  )
}
