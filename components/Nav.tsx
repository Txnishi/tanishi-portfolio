"use client"
import Image from "next/image"
import { music } from "@/lib/music"
import { useMusic } from "@/lib/useMusic"

const links = ["projects", "about", "contact"]

function toggleTheme() {
  const root = document.documentElement
  const next = root.dataset.theme === "dark" ? "light" : "dark"
  root.dataset.theme = next
  try {
    localStorage.setItem("theme", next)
  } catch {}
}

export default function Nav() {
  const playing = useMusic()
  return (
    <header className="flex flex-wrap items-center gap-x-5 gap-y-1 pt-5 font-pixel sm:gap-x-9">
      <nav aria-label="Main" className="flex gap-5 sm:gap-9">
        {links.map((l) => (
          <a key={l} href={`#${l}`} className="relative py-2 sm:text-lg">
            {l}
            <svg
              aria-hidden
              viewBox="0 0 100 10"
              preserveAspectRatio="none"
              className="scribble absolute -bottom-1 left-0 h-2.5 w-full text-rose"
            >
              <path
                pathLength="1"
                d="M1 5 C30 1 70 1 98 3 C60 4 35 6 22 8 C45 6 65 6 80 8"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
              />
            </svg>
          </a>
        ))}
      </nav>
      <div className="ml-auto flex items-center gap-4">
        <button
          onClick={music.toggle}
          aria-pressed={playing}
          aria-label="Piano music"
          className="py-2 sm:text-lg"
        >
          ♪ {playing ? "on" : "off"}
        </button>
        <button
          onClick={toggleTheme}
          aria-label="Switch between light and dark"
          className="relative size-16 transition-transform hover:rotate-12 sm:size-20"
        >
          <Image
            src="/watercolor/sun.webp"
            alt=""
            fill
            sizes="80px"
            className="light-only object-contain"
          />
          <Image
            src="/watercolor/moon.webp"
            alt=""
            fill
            sizes="80px"
            className="dark-only object-contain"
          />
        </button>
      </div>
    </header>
  )
}
