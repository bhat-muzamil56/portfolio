
'use client'

import { useEffect, useRef } from 'react'

export function ScrollProgress() {
  const progressRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    let frame = 0

    function updateProgress() {
      const scrollTop = window.scrollY

      const scrollHeight =
        document.documentElement.scrollHeight -
        window.innerHeight

      const progress =
        scrollHeight > 0
          ? Math.min(1, Math.max(0, scrollTop / scrollHeight))
          : 0

      if (progressRef.current) {
        progressRef.current.style.transform =
          `scaleX(${progress})`
      }
    }

    function scheduleUpdate() {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(updateProgress)
    }

    const observer = new ResizeObserver(scheduleUpdate)

    observer.observe(document.body)

    window.addEventListener('scroll', scheduleUpdate, {
      passive: true,
    })

    window.addEventListener('resize', scheduleUpdate)

    updateProgress()

    return () => {
      cancelAnimationFrame(frame)
      observer.disconnect()
      window.removeEventListener('scroll', scheduleUpdate)
      window.removeEventListener('resize', scheduleUpdate)
    }
  }, [])

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-x-0 top-0 z-[100] h-[3px]"
    >
      <div
        ref={progressRef}
        className="h-full w-full origin-left bg-gradient-to-r from-orange-700 via-orange-500 to-orange-300"
        style={{
          transform: 'scaleX(0)',
          boxShadow: '0 0 15px #f97316, 0 0 5px #fb923c',
        }}
      />
    </div>
  )
}
