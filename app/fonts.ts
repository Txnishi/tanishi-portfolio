import { Geist, La_Belle_Aurore, Pixelify_Sans } from "next/font/google"

export const hand = La_Belle_Aurore({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-hand-src",
})

export const pixel = Pixelify_Sans({
  subsets: ["latin"],
  variable: "--font-pixel-src",
})

export const body = Geist({
  subsets: ["latin"],
  variable: "--font-body-src",
})
