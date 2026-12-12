"use client"
import Image from "next/image"
import { useRef } from "react"
import { photos } from "@/data/photos"
import { site, tools } from "@/data/site"
import { music } from "@/lib/music"
import { useMusic } from "@/lib/useMusic"

export default function Desk() {
  const playing = useMusic()
  const dialog = useRef<HTMLDialogElement>(null)

  return (
    <section id="about" className="py-20">
      <h2 className="font-hand text-5xl sm:text-6xl">On my desk</h2>
      <div className="mt-6 grid gap-x-16 gap-y-6 md:grid-cols-[1.3fr_1fr]">
        <p className="max-w-prose text-lg leading-relaxed">
          I like websites that feel like somebody lives there. I work across the
          stack, and I&apos;m looking for a full stack role where the details
          matter. Away from the keyboard it&apos;s books, coffee and something
          with strawberries in it.
        </p>
        <div>
          <h3 className="font-pixel text-lg">In my bag</h3>
          <ul className="mt-3 flex flex-wrap gap-2 text-sm">
            {tools.map((t, i) => (
              <li
                key={t}
                className={`px-2.5 py-1 ${["bg-blush", "bg-sage", "bg-butter"][i % 3]}`}
              >
                {t}
              </li>
            ))}
          </ul>
          {site.reading && (
            <p className="mt-4 text-soft">Currently reading {site.reading}</p>
          )}
        </div>
      </div>

      <div className="mt-14 grid grid-cols-2 items-stretch gap-y-8 border-[#8a6a50] *:border-b-[6px] *:border-[#8a6a50] *:px-2 *:object-contain *:object-bottom sm:items-end sm:border-b-[6px] sm:*:border-b-0 sm:*:px-0 sm:flex sm:justify-between sm:gap-x-2">
        <Image
          src="/watercolor/books.webp"
          alt="A stack of old books with a pink flower on top"
          width={640}
          height={532}
          className="w-full sm:w-[23%]"
        />
        <button
          onClick={() => dialog.current?.showModal()}
          className="group flex flex-col justify-end sm:mb-1 sm:w-[21%]"
        >
          <span className="mb-3 block w-full font-pixel text-soft group-hover:text-ink">
            See my photos
          </span>
          <Image
            src="/pixel/camera.webp"
            alt=""
            width={480}
            height={285}
            unoptimized
            className="transition-transform group-hover:-rotate-3"
          />
        </button>
        <Image
          src="/watercolor/cake.webp"
          alt="A slice of strawberry cake"
          width={640}
          height={632}
          className="w-full sm:-mb-4 sm:w-[21%]"
        />
        <button
          onClick={music.toggle}
          aria-pressed={playing}
          className="group flex flex-col justify-end sm:w-[27%]"
        >
          <span className="block font-pixel text-soft group-hover:text-ink">
            {playing ? "Let her nap" : "Wake her for a song"}
          </span>
          <span className={`block ${playing ? "bop" : "breathe"}`}>
            <Image
              src={`/pixel/piano-${playing ? "awake" : "asleep"}.webp`}
              alt=""
              width={480}
              height={455}
              unoptimized
              className="w-full"
            />
          </span>
        </button>
      </div>

      <dialog
        ref={dialog}
        className="photos"
        aria-label="My photos"
        onClick={(e) => e.target === e.currentTarget && dialog.current?.close()}
      >
        <div className="flex flex-wrap items-center justify-center gap-6">
          {photos.map((p, i) => (
            <div
              key={p.src}
              className="develop"
              style={{ animationDelay: `${i * 120}ms` }}
            >
              <figure
                className="polaroid w-64 p-3 pb-2"
                style={{ rotate: `${[-4, 3, -2, 5][i % 4]}deg` }}
              >
                <Image
                  src={p.src}
                  alt={p.caption}
                  width={480}
                  height={505}
                  className="aspect-square object-cover"
                />
                <figcaption className="pt-2 text-center font-hand text-xl">
                  {p.caption}
                </figcaption>
              </figure>
            </div>
          ))}
        </div>
        <form method="dialog" className="mt-8 text-center">
          <button className="pixel-btn text-ink">Put them back</button>
        </form>
      </dialog>
    </section>
  )
}
