import Image from "next/image"
import { projects } from "@/data/projects"

const tapes = ["bg-[#f4b6c2]", "bg-[#b9cfb0]", "bg-[#f6d77a]"]
const status = { live: "Live", building: "Building now", next: "Up next" }

export default function Projects() {
  return (
    <section id="projects" className="py-20">
      <h2 className="font-hand text-5xl sm:text-6xl">Things I&apos;m making</h2>
      <ul className="mt-14 grid gap-x-12 gap-y-16 md:grid-cols-2">
        {projects.map((p, i) => (
          <li
            key={p.title}
            className={`relative bg-card p-5 shadow-[0_8px_24px_rgb(60_40_20/0.12)] ${i % 2 ? "rotate-1 md:mt-12" : "-rotate-1"}`}
          >
            <span
              className={`tape -top-4 left-10 z-10 -rotate-2 ${tapes[i % tapes.length]}`}
            />
            <div className="relative aspect-16/10 bg-paper">
              <Image
                src={p.image}
                alt=""
                fill
                sizes="(min-width: 768px) 480px, 90vw"
                className="object-contain p-4"
              />
            </div>
            <div className="mt-5 flex items-baseline justify-between gap-4">
              <h3 className="font-pixel text-2xl">{p.title}</h3>
              <span className="shrink-0 font-pixel text-sm text-rose">
                {status[p.status]}
              </span>
            </div>
            <p className="mt-2 leading-relaxed">{p.blurb}</p>
            <p className="mt-3 text-sm text-soft">{p.stack.join(", ")}</p>
            {(p.live || p.code) && (
              <p className="mt-4 flex gap-6 font-pixel">
                {p.live && (
                  <a className="underline underline-offset-4" href={p.live}>
                    Visit site
                  </a>
                )}
                {p.code && (
                  <a className="underline underline-offset-4" href={p.code}>
                    See the code
                  </a>
                )}
              </p>
            )}
          </li>
        ))}
      </ul>
    </section>
  )
}
