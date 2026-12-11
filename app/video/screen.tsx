"use client"

import { useRouter } from "next/navigation"
import VideoChat from "../components/video/VideoChat"

export default function VideoScreen() {
  const router = useRouter()
  return <VideoChat onBack={() => router.push("/")} />
}
