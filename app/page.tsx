import BackgroundGrid from "@/components/BackgroundGrid"
import Contact from "@/components/Contact"
import Desk from "@/components/Desk"
import Hero from "@/components/Hero"
import Nav from "@/components/Nav"
import Projects from "@/components/Projects"
import SleepyCat from "@/components/SleepyCat"

export default function Home() {
  return (
    <div className="relative mx-auto max-w-6xl px-5 sm:px-10">
      <BackgroundGrid />
      <Nav />
      <main>
        <Hero />
        <Projects />
        <Desk />
        <Contact />
      </main>
      <SleepyCat />
    </div>
  )
}
