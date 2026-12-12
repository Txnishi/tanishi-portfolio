"use client"
import Image from "next/image"
import { useEffect, useState } from "react"

const moods = ["sleep", "peek", "stretch", "wave"] as const
type Mood = (typeof moods)[number]

// How long each waking mood lasts, and what follows it.
const next: Partial<Record<Mood, [Mood, number]>> = {
  stretch: ["wave", 900],
  wave: ["sleep", 5000],
}

export default function SleepyCat() {
  const [mood, setMood] = useState<Mood>("sleep")
  const [hops, setHops] = useState(0)

  useEffect(() => {
    const step = next[mood]
    if (!step) return
    const id = setTimeout(() => setMood(step[0]), step[1])
    return () => clearTimeout(id)
  }, [mood, hops])

  const pet = () => {
    if (mood === "wave") setHops(hops + 1)
    else setMood("stretch")
  }

  return (
    <button
      aria-label="Pet the cat"
      onClick={pet}
      onPointerEnter={() => setMood((m) => (m === "sleep" ? "peek" : m))}
      onPointerLeave={() => setMood((m) => (m === "peek" ? "sleep" : m))}
      className="fixed bottom-2 right-2 z-20 w-24 sm:right-6 sm:w-40"
    >
      <span
        key={hops}
        className={`relative block aspect-480/459 ${mood === "sleep" ? "breathe" : ""} ${hops && mood === "wave" ? "animate-[bop_0.4s]" : ""}`}
      >
        {moods.map((m) => (
          <Image
            key={m}
            src={`/pixel/cat-${m}.webp`}
            alt=""
            fill
            unoptimized
            className={`${m === mood ? "" : "opacity-0"}`}
          />
        ))}
      </span>
    </button>
  )
}
