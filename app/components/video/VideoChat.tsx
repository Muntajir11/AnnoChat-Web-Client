"use client"

import { useEffect, useRef, useState } from "react"
import { useVideoTuning } from "../../hooks/useVideoTuning"
import { useSignaling } from "../../hooks/useSignaling"
import { usePeerChat } from "../../hooks/usePeerChat"
import { getCallMedia, mediaErrorMessage } from "../../lib/media"
import { GreetingBubble } from "../brand"
import { ConnectionBanner, ReportSheet } from "../chat-parts"
import { BackIcon, CameraIcon, CameraOffIcon, CloseIcon, FlagIcon, FlipIcon, MicIcon, MicOffIcon } from "../icons"
import { LocalVideoOverlay, StreamVideo } from "./LocalVideoOverlay"

function Control({
  label,
  onClick,
  pressed,
  dark = false,
  children,
}: {
  label: string
  onClick: () => void
  pressed?: boolean
  dark?: boolean
  children: React.ReactNode
}) {
  return (
    <button
      type="button"
      aria-label={label}
      aria-pressed={pressed}
      onClick={onClick}
      className={`tap flex h-14 w-14 shrink-0 items-center justify-center rounded-[18px] text-white ${
        dark ? "bg-sea-deep/85" : "bg-sea-1"
      }`}
    >
      {children}
    </button>
  )
}

function useCallClock(running: boolean) {
  const [secs, setSecs] = useState(0)
  const [wasRunning, setWasRunning] = useState(running)
  if (wasRunning !== running) {
    setWasRunning(running)
    setSecs(0)
  }
  useEffect(() => {
    if (!running) return
    const startedAt = Date.now()
    const id = setInterval(() => setSecs(Math.floor((Date.now() - startedAt) / 1000)), 1000)
    return () => clearInterval(id)
  }, [running])
  return `${String(Math.floor(secs / 60)).padStart(2, "0")}:${String(secs % 60).padStart(2, "0")}`
}

export default function VideoChat({ onBack }: { onBack: () => void }) {
  const facingRef = useRef<"user" | "environment">("user")
  const [localStream, setLocalStream] = useState<MediaStream | null>(null)
  const [remoteStream, setRemoteStream] = useState<MediaStream | null>(null)
  const [isVideoEnabled, setIsVideoEnabled] = useState(true)
  const [isAudioEnabled, setIsAudioEnabled] = useState(true)
  const [reporting, setReporting] = useState(false)
  const [mediaError, setMediaError] = useState<string | null>(null)
  const [askingCamera, setAskingCamera] = useState(false)
  useVideoTuning(localStream)
  const signaling = useSignaling()
  const chat = usePeerChat({
    send: signaling.send,
    onFrame: signaling.onFrame,
    mode: "video",
    localStream,
    onRemoteStream: (s) => setRemoteStream(s),
  })
  const clock = useCallClock(chat.matched)

  useEffect(() => {
    void signaling.connect("video")
    return () => signaling.disconnect()
    // eslint-disable-next-line react-hooks/exhaustive-deps -- connect once per mount
  }, [])

  // Stop the camera when leaving the page.
  const streamRef = useRef(localStream)
  useEffect(() => {
    streamRef.current = localStream
  }, [localStream])
  useEffect(() => () => streamRef.current?.getTracks().forEach((t) => t.stop()), [])

  // Clear the stranger's video and close the report sheet when the match ends.
  const [wasMatched, setWasMatched] = useState(chat.matched)
  if (wasMatched !== chat.matched) {
    setWasMatched(chat.matched)
    if (!chat.matched) {
      setRemoteStream(null)
      setReporting(false)
    }
  }

  async function startCamera() {
    setMediaError(null)
    setAskingCamera(true)
    try {
      const stream = await getCallMedia(facingRef.current)
      setLocalStream(stream)
      setIsAudioEnabled(true)
      setIsVideoEnabled(true)
      return stream
    } catch (err) {
      setMediaError(mediaErrorMessage(err))
      return null
    } finally {
      setAskingCamera(false)
    }
  }

  async function flipCamera() {
    const next = facingRef.current === "user" ? "environment" : "user"
    try {
      const fresh = await getCallMedia(next)
      facingRef.current = next
      fresh.getAudioTracks().forEach((t) => (t.enabled = isAudioEnabled))
      fresh.getVideoTracks().forEach((t) => (t.enabled = isVideoEnabled))
      const newVideo = fresh.getVideoTracks()[0]
      const newAudio = fresh.getAudioTracks()[0]
      if (newVideo) await chat.replaceTrack(newVideo)
      if (newAudio) await chat.replaceTrack(newAudio)
      localStream?.getTracks().forEach((t) => t.stop())
      setLocalStream(fresh)
      setMediaError(null)
    } catch (err) {
      setMediaError(mediaErrorMessage(err))
    }
  }

  const toggleAudio = () => {
    localStream?.getAudioTracks().forEach((t) => (t.enabled = !isAudioEnabled))
    setIsAudioEnabled((v) => !v)
  }
  const toggleVideo = () => {
    localStream?.getVideoTracks().forEach((t) => (t.enabled = !isVideoEnabled))
    setIsVideoEnabled((v) => !v)
  }

  const start = async () => {
    const stream = localStream || (await startCamera())
    if (stream) chat.find()
  }

  const goHome = () => {
    if (chat.matched) chat.leave()
    else if (chat.searching) chat.cancel()
    onBack()
  }

  const connection = <ConnectionBanner status={signaling.status} onReconnect={() => void signaling.reconnect()} />
  const micLabel = isAudioEnabled ? "Mute microphone" : "Unmute microphone"
  const camLabel = isVideoEnabled ? "Turn camera off" : "Turn camera on"

  // In a call, or the stranger just left: the stranger's video fills the screen.
  if (chat.matched || chat.peerLeft) {
    return (
      <div className="relative h-[100dvh] overflow-hidden bg-sea-2 text-white">
        {remoteStream ? (
          <StreamVideo stream={remoteStream} className="absolute inset-0 h-full w-full" />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center px-8 text-center text-[15px] text-foam" aria-live="polite">
            {chat.peerLeft ? "" : chat.connectFailed ? "We couldn't connect you two. Tap Next to try someone else." : "Connecting…"}
          </div>
        )}
        <div className="absolute inset-x-0 top-0 z-10">{connection}</div>

        <div className="absolute inset-x-3.5 top-[max(16px,env(safe-area-inset-top))] z-10 flex items-center gap-2">
          <span className="rounded-full bg-sea-deep/75 px-3.5 py-2 text-[15px] font-bold">Stranger</span>
          {chat.matched && (
            <span className="rounded-full bg-sea-deep/75 px-3 py-2 text-sm tabular-nums" aria-label={`Call time ${clock}`}>
              {clock}
            </span>
          )}
          {chat.matched && (
            <button
              type="button"
              onClick={() => setReporting(true)}
              aria-label="Report this person"
              className="tap ml-auto flex h-11 w-11 items-center justify-center rounded-[14px] bg-sea-deep/75"
            >
              <FlagIcon />
            </button>
          )}
        </div>

        {chat.matched && <LocalVideoOverlay stream={localStream} />}

        {chat.peerLeft ? (
          <div className="absolute inset-x-3 bottom-[max(26px,env(safe-area-inset-bottom))] z-30 mx-auto max-w-lg rounded-[28px] bg-sea-1 px-5 pt-[22px] pb-5" role="status">
            <h2 className="font-display text-[28px] leading-[1.05] font-extrabold">Stranger left the chat</h2>
            <p className="mt-2 mb-[18px] text-[15px] text-foam">That&apos;s how it goes. Someone new is a tap away.</p>
            <div className="flex flex-col gap-2.5 sm:flex-row">
              <button type="button" onClick={() => chat.find()} className="tap h-[60px] rounded-[20px] bg-lemon sm:flex-1 text-lg font-bold text-ink">
                Find someone new
              </button>
              <button
                type="button"
                onClick={goHome}
                className="tap h-14 rounded-[20px] text-[17px] sm:flex-1 font-semibold shadow-[inset_0_0_0_1.5px_rgba(255,255,255,0.18)] sm:h-[60px]"
              >
                Back to home
              </button>
            </div>
          </div>
        ) : (
          <div className="absolute inset-x-3.5 bottom-[max(28px,env(safe-area-inset-bottom))] z-10 mx-auto flex max-w-lg items-center gap-2">
            <Control label="Leave video chat" onClick={() => chat.leave()} dark>
              <CloseIcon />
            </Control>
            <Control label={micLabel} onClick={toggleAudio} pressed={!isAudioEnabled} dark>
              {isAudioEnabled ? <MicIcon /> : <MicOffIcon />}
            </Control>
            <Control label="Flip camera" onClick={() => void flipCamera()} dark>
              <FlipIcon />
            </Control>
            <button type="button" onClick={() => chat.next()} className="tap h-14 flex-1 rounded-[18px] bg-white text-[17px] font-bold text-ink">
              Next
            </button>
          </div>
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

  // Camera check, and the wait while we find someone.
  const connecting = signaling.status !== "ready"
  return (
    <div className="flex h-[100dvh] flex-col bg-sea text-white">
      {connection}
      <div className="mx-auto flex w-full max-w-md flex-1 flex-col px-5 pt-3 pb-[max(28px,env(safe-area-inset-bottom))]">
        <div className="flex items-center">
          <button type="button" onClick={goHome} aria-label="Back to home" className="tap -ml-2.5 rounded-[14px] p-2.5">
            <BackIcon />
          </button>
        </div>

        <div className={`relative mt-2 min-h-0 flex-1 ${localStream ? "mb-[76px]" : ""}`}>
          <div className="absolute inset-0 overflow-hidden rounded-[28px] bg-sea-2">
            {localStream && isVideoEnabled ? (
              <StreamVideo stream={localStream} mirrored muted className="h-full w-full" />
            ) : (
              <div className="flex h-full flex-col items-center justify-center gap-4 px-8 text-center text-[15px] text-foam">
                {localStream ? (
                  "Your camera is off"
                ) : (
                  <>
                    <p>{mediaError || "We need your camera and microphone for video chat."}</p>
                    <button
                      type="button"
                      onClick={() => void startCamera()}
                      disabled={askingCamera}
                      className="tap h-12 rounded-2xl bg-white px-5 font-bold text-ink"
                    >
                      Allow camera
                    </button>
                  </>
                )}
              </div>
            )}
            {chat.searching && (
              <div className="absolute inset-0 flex items-center justify-center bg-sea/70">
                <div className="scale-75">
                  <GreetingBubble />
                </div>
              </div>
            )}
          </div>
          {localStream && (
            <div className="absolute inset-x-0 -bottom-[76px] flex justify-center gap-2.5">
              <Control label={micLabel} onClick={toggleAudio} pressed={!isAudioEnabled}>
                {isAudioEnabled ? <MicIcon /> : <MicOffIcon />}
              </Control>
              <Control label={camLabel} onClick={toggleVideo} pressed={!isVideoEnabled}>
                {isVideoEnabled ? <CameraIcon /> : <CameraOffIcon />}
              </Control>
              <Control label="Flip camera" onClick={() => void flipCamera()}>
                <FlipIcon />
              </Control>
            </div>
          )}
        </div>

        <h1 className="mt-6 font-display text-[32px] leading-[1.05] font-extrabold" aria-live="polite">
          {chat.searching ? "Finding someone…" : localStream ? "Looking good?" : "Video chat"}
        </h1>
        <p className="mt-2 text-[15px] leading-snug text-foam">
          {(localStream && mediaError) ||
            chat.chatError ||
            signaling.error ||
            (chat.searching
              ? "This usually takes a few seconds."
              : "The stranger sees you only once you're matched. Tap Next anytime to leave.")}
        </p>
        <div className="mt-6">
          {chat.searching ? (
            <button type="button" onClick={() => chat.cancel()} className="tap h-14 w-full rounded-2xl text-[17px] font-semibold">
              Cancel
            </button>
          ) : (
            <button
              type="button"
              onClick={() => void start()}
              disabled={connecting || askingCamera}
              className="tap h-[60px] w-full rounded-[20px] bg-lemon text-lg font-bold text-ink"
            >
              {connecting ? "Connecting…" : "Start video chat"}
            </button>
          )}
        </div>
      </div>
    </div>
  )
}
