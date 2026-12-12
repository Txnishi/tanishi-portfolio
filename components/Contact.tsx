import Image from "next/image"
import { contactLinks, site } from "@/data/site"

export default function Contact() {
  return (
    <section id="contact" className="pb-48 pt-20">
      <div className="polaroid mx-auto grid max-w-4xl -rotate-1 p-7 sm:p-10 md:grid-cols-2">
        <div className="pb-8 md:border-r-2 md:border-[#e2d8c7] md:pb-0 md:pr-10">
          <h2 className="font-hand text-5xl">Write to me</h2>
          <p className="mt-5 font-hand text-2xl leading-relaxed">
            Have a role, a project, or a good book to recommend? I&apos;d love
            to hear about it.
          </p>
          <p className="mt-4 font-hand text-3xl">{site.name.split(" ")[0]}</p>
        </div>
        <div className="md:pl-10">
          <div className="ml-auto w-28 border-[6px] border-dotted border-[#f6f1e7] bg-[#dfe8d8] p-2 outline-2 outline-[#e2d8c7]">
            <Image
              src="/watercolor/lotus.webp"
              alt=""
              width={640}
              height={788}
            />
          </div>
          <ul className="mt-8 font-pixel text-xl">
            {contactLinks.map((l) => (
              <li key={l.label} className="border-b-2 border-[#e2d8c7]">
                <a
                  href={l.href}
                  className="flex justify-between py-3 hover:text-[#a8405a]"
                >
                  {l.label} <span aria-hidden>→</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
