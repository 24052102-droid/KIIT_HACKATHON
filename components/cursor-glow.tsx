"use client"

import { useEffect, useState } from "react"

export function CursorGlow() {
  const [position, setPosition] = useState({ x: 0, y: 0 })
  const [isHovering, setIsHovering] = useState(false)
  const [isClicking, setIsClicking] = useState(false)

  useEffect(() => {
    const move = (e: MouseEvent) => {
      setPosition({ x: e.clientX, y: e.clientY })
    }

    const addHover = () => setIsHovering(true)
    const removeHover = () => setIsHovering(false)

    const down = () => setIsClicking(true)
    const up = () => setIsClicking(false)

    document.addEventListener("mousemove", move)
    document.addEventListener("mousedown", down)
    document.addEventListener("mouseup", up)

    document.querySelectorAll("button, a").forEach((el) => {
      el.addEventListener("mouseenter", addHover)
      el.addEventListener("mouseleave", removeHover)
    })

    return () => {
      document.removeEventListener("mousemove", move)
      document.removeEventListener("mousedown", down)
      document.removeEventListener("mouseup", up)
    }
  }, [])

  return (
    <>
      {/* Main precise dot */}
      <div
        className="pointer-events-none fixed z-[9999] rounded-full bg-primary transition-all duration-150"
        style={{
          left: position.x,
          top: position.y,
          width: isHovering ? 10 : 8,
          height: isHovering ? 10 : 8,
          opacity: 0.9,
          transform: `translate(-50%, -50%) scale(${isClicking ? 0.75 : 1})`,
        }}
      />

      {/* Soft outer glow */}
      <div
        className="pointer-events-none fixed z-[9998] rounded-full bg-primary transition-all duration-200"
        style={{
          left: position.x,
          top: position.y,
          width: isHovering ? 28 : 22,
          height: isHovering ? 28 : 22,
          opacity: 0.15,
          filter: "blur(10px)",
          transform: "translate(-50%, -50%)",
        }}
      />
    </>
  )
}