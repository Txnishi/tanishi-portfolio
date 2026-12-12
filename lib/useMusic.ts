"use client"
import { useSyncExternalStore } from "react"
import { music } from "./music"

export const useMusic = () =>
  useSyncExternalStore(music.subscribe, music.isPlaying, () => false)
