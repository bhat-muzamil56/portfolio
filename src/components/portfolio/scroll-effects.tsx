
'use client'

import { useEffect } from 'react'

export function ScrollEffects() {
  useEffect(() => {
    const reducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches

    if (reducedMotion) return

    const sections = document.querySelectorAll(
      'main section:not(#hero)'
    )

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('cinematic-visible')
            observer.unobserve(entry.target)
          }
        })
      },
      {
        threshold: 0,
        rootMargin: '0px 0px -60px 0px',
      }
    )

    sections.forEach((section) => {
      observer.observe(section)
    })

    return () => {
      observer.disconnect()

      sections.forEach((section) => {
        section.classList.remove('cinematic-visible')
      })
    }
  }, [])

  return (
    <style>{`
      @keyframes cinematicSectionReveal {
        from {
          opacity: 0.55;
          transform: translateY(24px);
        }

        to {
          opacity: 1;
          transform: translateY(0);
        }
      }

      .cinematic-visible > h2,
      .cinematic-visible > div > h2,
      .cinematic-visible > div > header {
        animation: cinematicSectionReveal
          0.85s cubic-bezier(0.22, 1, 0.36, 1)
          both;
      }

      @media (prefers-reduced-motion: reduce) {
        .cinematic-visible > h2,
        .cinematic-visible > div > h2,
        .cinematic-visible > div > header {
          animation: none !important;
        }
      }
    `}</style>
  )
}
