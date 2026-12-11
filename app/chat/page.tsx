import type { Metadata } from "next"
import ChatScreen from "./screen"

export const metadata: Metadata = {
  title: "Text chat",
  description: "Get matched with a random stranger for an anonymous text chat.",
  alternates: { canonical: "/chat" },
}

export default function ChatPage() {
  return <ChatScreen />
}
