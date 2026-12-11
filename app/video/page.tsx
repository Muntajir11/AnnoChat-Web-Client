import type { Metadata } from "next"
import VideoScreen from "./screen"

export const metadata: Metadata = {
  title: "Video chat",
  description: "Get matched with a random stranger for an anonymous video chat.",
  alternates: { canonical: "/video" },
}

export default function VideoPage() {
  return <VideoScreen />
}
