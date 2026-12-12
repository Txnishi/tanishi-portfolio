import type { Metadata } from "next"
import { body, hand, pixel } from "./fonts"
import "./globals.css"

export const metadata: Metadata = {
  title: "Tanishi Devlal, full stack developer",
  description:
    "Portfolio of Tanishi Devlal, a full stack developer. Open for hire.",
}

// Runs before first paint so the saved theme never flashes.
const themeScript = `try{var t=localStorage.getItem("theme")}catch(e){}
document.documentElement.dataset.theme=t||(matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light")`

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${hand.variable} ${pixel.variable} ${body.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="antialiased">{children}</body>
    </html>
  )
}
