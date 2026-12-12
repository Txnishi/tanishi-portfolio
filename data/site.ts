// Everything personal lives here. Leave a value as "" and its link stays hidden.
export const site = {
  name: "Tanishi Devlal",
  role: "Full stack developer",
  github: "https://github.com/Txnishi",
  linkedin: "",
  email: "",
  resume: "", // e.g. "/resume.pdf", with the file in public/
  reading: "", // e.g. "The Midnight Library"
}

export const contactLinks = [
  { label: "email", href: site.email && `mailto:${site.email}` },
  { label: "linkedin", href: site.linkedin },
  { label: "github", href: site.github },
  { label: "resume", href: site.resume },
].filter((l) => l.href)

export const tools = [
  "React",
  "Next.js",
  "TypeScript",
  "Tailwind CSS",
  "anime.js",
]
