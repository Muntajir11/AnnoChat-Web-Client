"use client"

import { useRouter } from "next/navigation"
import RandomChat from "../components/random-chat"

export default function ChatScreen() {
  const router = useRouter()
  return <RandomChat onBack={() => router.push("/")} />
}
