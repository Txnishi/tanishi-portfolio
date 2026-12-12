import Image from "next/image"
import CurrentlyLikely from "@/components/CurrentlyLikely"
import { site } from "@/data/site"

export default function Hero() {
  return (
    <section className="grid items-center gap-14 py-12 md:min-h-[calc(100svh-7rem)] md:grid-cols-[1.15fr_1fr] md:gap-8">
      <div>
        <div className="flex items-end gap-4">
          <div className="group relative h-24 w-20 shrink-0">
            <Image
              src="/images/mario-flower-pixel-Photoroom.png"
              alt=""
              fill
              unoptimized
              className="pixelated object-contain group-hover:opacity-0"
            />
            <Image
              src="/images/excited-mario-pixel-flower.png"
              alt=""
              fill
              unoptimized
              className="pixelated object-contain opacity-0 group-hover:animate-bounce group-hover:opacity-100"
            />
          </div>
          <p className="font-hand text-4xl sm:text-5xl">Hi, I&apos;m</p>
        </div>
        <h1 className="mt-3 font-hand text-[clamp(3.6rem,9vw,6.5rem)] leading-[1.05]">
          {site.name}
        </h1>
        <p className="mt-4 max-w-md text-lg leading-relaxed">
          {site.role}. I make pixel-perfect React applications, and the parts
          behind them that you don&apos;t see.
        </p>
        <div className="mt-8 flex flex-wrap items-center gap-6">
          <a href="#contact" className="pixel-btn flex items-center gap-2.5">
            Open for hire
            <span className="size-3 border-2 border-ink bg-green-500" />
          </a>
          {site.resume && (
            <a href={site.resume} className="flex items-center gap-2 font-pixel">
              <Image
                src="/images/resume-cute-icon-Photoroom.png"
                alt=""
                width={64}
                height={64}
                className="-rotate-8 transition-transform hover:rotate-0"
              />
              Resume
            </a>
          )}
        </div>
        <CurrentlyLikely />
      </div>

      <div className="relative mx-auto w-full max-w-sm pb-10 md:max-w-md">
        <Image
          src="/watercolor/vine.webp"
          alt=""
          width={640}
          height={1264}
          className="absolute -right-10 -top-16 w-44 rotate-12 lg:-right-16 lg:w-52"
        />
        <figure className="polaroid relative w-[86%] -rotate-3 p-4 pb-3">
          <span className="tape -top-4 left-1/3 -rotate-3 bg-[#f4b6c2]" />
          <Image
            src="/watercolor/portrait.webp"
            alt="Drawn portrait of Tanishi smiling in a field of yellow flowers"
            width={800}
            height={841}
            priority
            sizes="(min-width: 768px) 380px, 80vw"
          />
          <figcaption className="pt-3 pr-16 text-center font-hand text-2xl">
            hello from the garden
          </figcaption>
        </figure>
        <Image
          src="/watercolor/coffee.webp"
          alt=""
          width={640}
          height={736}
          className="absolute -bottom-2 right-0 w-28 sm:w-44"
        />
      </div>
    </section>
  )
}
