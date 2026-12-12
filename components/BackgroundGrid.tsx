"use client"
import React, { useEffect, useState, useRef } from "react"
import { animate, stagger } from "animejs"

export default function BackgroundGrid() {
  const [gridDimensions, setGridDimensions] = useState({ columns: 0, rows: 0 })
  const containerRef = useRef(null)

  // Tweak this to make the grid squares larger or smaller
  const CELL_SIZE = 65

  useEffect(() => {
    const calculateGrid = () => {
      const availableWidth = window.innerWidth + CELL_SIZE * 2
      const availableHeight = window.innerHeight * 1.1

      const columns = Math.floor(availableWidth / CELL_SIZE)
      const rows = Math.floor(availableHeight / CELL_SIZE)
      setGridDimensions({ columns, rows })
    }

    // Calculate immediately on first load
    calculateGrid()

    // Debounce logic: only recalculate 200ms AFTER the user stops resizing
    let timeoutId: ReturnType<typeof setTimeout>
    const handleResize = () => {
      clearTimeout(timeoutId)
      timeoutId = setTimeout(() => {
        calculateGrid()
      }, 200)
    }

    window.addEventListener("resize", handleResize)
    return () => {
      window.removeEventListener("resize", handleResize)
      clearTimeout(timeoutId)
    }
  }, [])

  useEffect(() => {
    if (gridDimensions.columns > 0 && gridDimensions.rows > 0) {
      // 2. V4 Animation Syntax: animate(target, parameters)
      if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
        document
          .querySelectorAll<HTMLElement>(".grid-dot")
          .forEach((dot) => (dot.style.opacity = "1"))
        return
      }
      animate(".grid-dot", {
        scale: [0, 1],
        opacity: [0, 1],
        // stagger is called directly
        delay: stagger(40, {
          grid: [gridDimensions.columns, gridDimensions.rows],
          from: "center",
        }),
        duration: 800,
        // 'ease' instead of 'easing', and standard naming (outBack instead of easeOutBack)
        ease: "outBack",
      })
    }
  }, [gridDimensions])

  const totalCells = gridDimensions.columns * gridDimensions.rows
  const cells = Array.from({ length: totalCells })

  return (
    <div
      ref={containerRef}
      className="fixed items-center justify-center inset-0 z-[-1] overflow-hidden pointer-events-none"
      style={{
        display: "grid",
        gridTemplateColumns: `repeat(${gridDimensions.columns}, ${CELL_SIZE}px)`,
        gridTemplateRows: `repeat(${gridDimensions.rows}, ${CELL_SIZE}px)`,
      }}
    >
      {cells.map((_, i) => (
        <div
          key={i}
          className={`relative border-line
            ${(i + 1) % gridDimensions.columns !== 0 ? "border-r" : ""}
            ${i < (gridDimensions.rows - 1) * gridDimensions.columns ? "border-b" : ""}
        `}
          style={{ width: CELL_SIZE, height: CELL_SIZE }}
        >
          {/* The dots sit exactly on the intersections */}
          {(i + 1) % gridDimensions.columns !== 0 &&
            i < (gridDimensions.rows - 1) * gridDimensions.columns && (
              <div
                className="grid-dot absolute rounded-full bg-line z-10"
                style={{
                  width: "4px",
                  height: "4px",
                  right: "-2.5px", // Centers the dot over the 1px border
                  bottom: "-2.5px",
                  opacity: 0, // Starts invisible so anime.js can fade it in
                }}
              />
            )}
        </div>
      ))}
    </div>
  )
}
