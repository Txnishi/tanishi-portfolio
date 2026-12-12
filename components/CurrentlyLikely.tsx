"use client"
import { useSyncExternalStore } from "react"

function activity(hour: number) {
  if (hour < 6) return "asleep, like the cat"
  if (hour < 10) return "on the first coffee"
  if (hour < 13) return "deep in code"
  if (hour < 15) return "having something sweet"
  if (hour < 19) return "chasing a bug"
  if (hour < 22) return "reading a chapter"
  return "saying “one more commit”"
}

const subscribe = (cb: () => void) => {
  const id = setInterval(cb, 60_000)
  return () => clearInterval(id)
}

export default function CurrentlyLikely() {
  const hour = useSyncExternalStore(
    subscribe,
    () => new Date().getHours(),
    () => -1
  )
  return (
    <p className="mt-8 min-h-6 font-pixel text-soft">
      {hour >= 0 && `Currently likely ${activity(hour)}`}
    </p>
  )
}
