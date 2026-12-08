
'use client'

import { useEffect, useState } from 'react'
import { Terminal, ArrowRight, Zap } from 'lucide-react'

const TEST_MODE = false

const messages = [
  'INITIALIZING EXPERIENCE',
  'LOADING DIGITAL WORKSPACE',
  'PREPARING INTERACTIVE SYSTEMS',
  'ESTABLISHING CONNECTION',
  'WELCOME TO MY PORTFOLIO',
]

export function CinematicIntro() {
  const [visible, setVisible] = useState(false)
  const [progress, setProgress] = useState(0)
  const [exiting, setExiting] = useState(false)

  useEffect(() => {
    const reducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches

    if (reducedMotion) return

    if (!TEST_MODE) {
      if (window.location.hash) return

      try {
        if (sessionStorage.getItem('portfolio-intro-seen')) {
          return
        }
      } catch {}
    }

    setVisible(true)
    setProgress(0)
    setExiting(false)
  }, [])

  useEffect(() => {
    if (!visible || exiting) return

    const start = performance.now()
    const duration = 4000

    const interval = window.setInterval(() => {
      const elapsed = performance.now() - start

      const nextProgress = Math.min(
        100,
        Math.floor((elapsed / duration) * 100)
      )

      setProgress(nextProgress)

      if (nextProgress >= 100) {
        window.clearInterval(interval)
        setExiting(true)
      }
    }, 30)

    return () => window.clearInterval(interval)
  }, [visible, exiting])

  useEffect(() => {
    if (!exiting) return

    try {
      sessionStorage.setItem('portfolio-intro-seen', 'true')
    } catch {}

    const timeout = window.setTimeout(() => {
      setVisible(false)
    }, 800)

    return () => window.clearTimeout(timeout)
  }, [exiting])

  useEffect(() => {
    if (!visible) return

    const previousOverflow = document.body.style.overflow

    document.body.style.overflow = 'hidden'

    return () => {
      document.body.style.overflow = previousOverflow
    }
  }, [visible])

  useEffect(() => {
    if (!visible) return

    function handleKey(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setExiting(true)
      }
    }

    window.addEventListener('keydown', handleKey)

    return () => {
      window.removeEventListener('keydown', handleKey)
    }
  }, [visible])

  if (!visible) return null

  const messageIndex = Math.min(
    messages.length - 1,
    Math.floor(progress / 20)
  )

  return (
    <div
      className={`fixed inset-0 z-[99999] flex items-center justify-center overflow-hidden bg-[#050505] transition-all duration-[800ms] ${
        exiting
          ? 'pointer-events-none scale-105 opacity-0'
          : 'opacity-100'
      }`}
    >
      <style>{`
        @keyframes introRotate {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }

        @keyframes introReverse {
          from { transform: rotate(360deg); }
          to { transform: rotate(0deg); }
        }

        @keyframes introPulse {
          0%, 100% { opacity: 0.3; }
          50% { opacity: 0.9; }
        }

        @keyframes introFloat {
          0%, 100% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(-10px);
          }
        }

        @keyframes introReveal {
          from {
            opacity: 0;
            transform: translateY(30px);
            filter: blur(8px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
            filter: blur(0);
          }
        }

        @keyframes introScan {
          from { top: -10%; }
          to { top: 110%; }
        }

        @keyframes introLogo {
          from {
            opacity: 0;
            transform: scale(0.65);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }

        @keyframes introGlow {
          0%, 100% {
            box-shadow: 0 0 40px #f9731625;
          }
          50% {
            box-shadow: 0 0 90px #f9731655;
          }
        }

        .intro-rotate {
          animation: introRotate 5s linear infinite;
        }

        .intro-reverse {
          animation: introReverse 8s linear infinite;
        }

        .intro-pulse {
          animation: introPulse 2s ease-in-out infinite;
        }

        .intro-float {
          animation: introFloat 3s ease-in-out infinite;
        }

        .intro-reveal {
          animation: introReveal 1s ease-out both;
        }

        .intro-scan {
          animation: introScan 3s linear infinite;
        }

        .intro-logo {
          animation: introLogo 0.9s ease-out both;
        }

        .intro-glow {
          animation: introGlow 2s ease-in-out infinite;
        }

        @media (prefers-reduced-motion: reduce) {
          .intro-rotate,
          .intro-reverse,
          .intro-pulse,
          .intro-float,
          .intro-reveal,
          .intro-scan,
          .intro-logo,
          .intro-glow {
            animation: none !important;
          }
        }
      `}</style>

      {/* Background grid */}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage: `
            linear-gradient(#f9731610 1px, transparent 1px),
            linear-gradient(90deg, #f9731610 1px, transparent 1px)
          `,
          backgroundSize: '45px 45px',
          maskImage:
            'radial-gradient(ellipse at center, black, transparent 85%)',
        }}
      />

      {/* Ambient orange lighting */}

      <div className="intro-pulse pointer-events-none absolute h-[500px] w-[500px] rounded-full bg-orange-600/15 blur-[130px]" />

      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_10%,#050505_85%)]" />

      {/* Scanning light */}

      <div className="intro-scan pointer-events-none absolute left-0 right-0 h-px bg-gradient-to-r from-transparent via-orange-500/50 to-transparent" />

      {/* Top left system information */}

      <div className="absolute left-5 top-6 sm:left-12 sm:top-8">
        <div className="flex items-center gap-3">

          <Terminal className="h-5 w-5 text-orange-400" />

          <span className="font-mono text-[10px] tracking-[0.2em] text-zinc-300">
            MUZAMIL.OS
          </span>

        </div>

        <p className="mt-2 font-mono text-[9px] tracking-widest text-zinc-500">
          PORTFOLIO SYSTEM / V2.0
        </p>
      </div>

      {/* Top right status */}

      <div className="absolute right-5 top-6 sm:right-12 sm:top-8">
        <div className="flex items-center gap-2">

          <span className="h-2 w-2 animate-pulse rounded-full bg-orange-400 shadow-[0_0_12px_#f97316]" />

          <span className="font-mono text-[9px] tracking-widest text-orange-400">
            {progress === 100 ? 'READY' : 'INITIALIZING'}
          </span>

        </div>
      </div>

      {/* Main cinematic content */}

      <div className="relative w-full max-w-2xl px-6 text-center">

        {/* Animated developer emblem */}

        <div className="intro-logo relative mx-auto mb-6 flex h-44 w-44 items-center justify-center sm:mb-10 sm:h-64 sm:w-64">

          {/* Outer rotating ring */}

          <div className="intro-rotate absolute inset-0 rounded-full border border-dashed border-orange-500/40">

            <span className="absolute left-1/2 top-0 h-2 w-2 rounded-full bg-orange-400 shadow-[0_0_20px_#fb923c]" />

            <span className="absolute bottom-0 left-1/2 h-2 w-2 rounded-full bg-orange-400" />

          </div>

          {/* Second rotating ring */}

          <div className="intro-reverse absolute inset-4 rounded-full border border-orange-500/30 sm:inset-5">

            <span className="absolute right-0 top-1/2 h-2 w-2 rounded-full bg-orange-300 shadow-[0_0_15px_#fb923c]" />

            <span className="absolute left-0 top-1/2 h-1.5 w-1.5 rounded-full bg-orange-600" />

          </div>

          {/* Inner ring */}

          <div className="absolute inset-8 rounded-full border border-orange-500/15 sm:inset-10" />

          {/* Floating logo */}

          <div className="intro-float relative">

            <div className="intro-glow flex h-24 w-24 items-center justify-center rounded-[28px] border border-orange-400/50 bg-gradient-to-br from-[#633517] via-[#26170d] to-[#0c0907] sm:h-36 sm:w-36 sm:rounded-[36px]">

              <span className="bg-gradient-to-br from-orange-200 via-orange-400 to-orange-600 bg-clip-text text-5xl font-black tracking-tighter text-transparent sm:text-7xl">
                M.
              </span>

            </div>

          </div>

          <Zap className="absolute -right-2 top-10 h-5 w-5 text-orange-400/70" />

        </div>

        {/* Name reveal */}

        <div className="intro-reveal">

          <p className="mb-4 font-mono text-[10px] tracking-[0.35em] text-orange-400">
            DIGITAL PORTFOLIO
          </p>

          <div className="text-3xl font-black tracking-tight text-white sm:text-5xl md:text-6xl">

            MUZAMIL

            <span className="ml-2 bg-gradient-to-r from-orange-300 via-orange-400 to-orange-600 bg-clip-text text-transparent">
              ARSHID
            </span>

          </div>

          <p className="mt-4 text-[9px] tracking-[0.2em] text-zinc-400 sm:text-xs">
            ENGINEER Â· DEVELOPER Â· INNOVATOR
          </p>

        </div>

        {/* Progress indicator */}

        <div className="mx-auto mt-8 max-w-sm sm:mt-12">

          <div className="mb-3 flex items-center justify-between gap-3">

            <span className="font-mono text-[9px] tracking-wider text-zinc-400">
              {messages[messageIndex]}
            </span>

            <span className="font-mono text-sm font-bold text-orange-400">
              {progress}%
            </span>

          </div>

          <div
            role="progressbar"
            aria-label="Intro animation progress"
            aria-valuenow={progress}
            aria-valuemin={0}
            aria-valuemax={100}
            className="h-1 overflow-hidden rounded-full bg-white/10"
          >

            <div
              className="h-full rounded-full bg-gradient-to-r from-orange-700 via-orange-500 to-orange-200 shadow-[0_0_20px_#f97316] transition-[width] duration-100"
              style={{
                width: `${progress}%`,
              }}
            />

          </div>

          {/* Progress segments */}

          <div className="mt-3 flex gap-1">

            {Array.from({ length: 20 }, (_, index) => (
              <div
                key={index}
                className={`h-1 flex-1 rounded-sm transition-colors duration-200 ${
                  progress >= (index + 1) * 5
                    ? 'bg-orange-500/70'
                    : 'bg-white/5'
                }`}
              />
            ))}

          </div>

          <p className="mt-5 font-mono text-[9px] tracking-widest text-zinc-500">
            CRAFTED WITH CODE &amp; CREATIVITY
          </p>

        </div>

      </div>

      {/* Bottom left developer signature */}

      <p className="absolute bottom-10 left-6 hidden font-mono text-[9px] tracking-widest text-zinc-500 sm:block sm:left-12">
        DESIGNED BY MUZAMIL ARSHID
      </p>

      {/* Skip animation */}

      <button
        type="button"
        onClick={() => setExiting(true)}
        className="absolute bottom-6 right-5 flex items-center gap-3 rounded-full border border-white/10 bg-white/5 px-5 py-3 font-mono text-[10px] tracking-wider text-zinc-300 transition-colors hover:border-orange-500/40 hover:bg-orange-500/10 hover:text-orange-400 sm:bottom-8 sm:right-12"
      >
        SKIP INTRO

        <ArrowRight className="h-4 w-4" />

      </button>

    </div>
  )
}

