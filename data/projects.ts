export type Project = {
  title: string
  blurb: string
  stack: string[]
  status: "live" | "building" | "next"
  image: string
  code?: string
  live?: string
}

export const projects: Project[] = [
  {
    title: "This portfolio",
    blurb:
      "The page you're on: a paper desk with two cats, a sun that turns into a moon, and a piano that writes its own tune.",
    stack: ["Next.js", "TypeScript", "Web Audio"],
    status: "building",
    image: "/watercolor/lotus.webp",
    code: "https://github.com/Txnishi/tanishi-portfolio",
  },
  {
    title: "Reading log",
    blurb:
      "A little library for the books I've finished and the ones I'm halfway through, with ratings and notes.",
    stack: ["Full stack"],
    status: "next",
    image: "/watercolor/books.webp",
  },
]
