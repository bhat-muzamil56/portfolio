'use client'

import dynamic from 'next/dynamic'
import Image from 'next/image'
import { motion } from 'framer-motion'
import { useSyncExternalStore } from 'react'
import {
  ArrowDown,
  ArrowUpRight,
  Download,
  Github,
  Mail,
  MapPin,
} from 'lucide-react'

const WorkspaceScene = dynamic(
  () => import('./workspace'),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-full items-center justify-center">
        <span className="animate-pulse font-mono text-orange-400">
          INITIALIZING WORKSPACE...
        </span>
      </div>
    ),
  }
)

function subscribeMotion(callback: () => void) {
  const query = window.matchMedia('(prefers-reduced-motion: reduce)')
  query.addEventListener('change', callback)
  return () => query.removeEventListener('change', callback)
}

function getMotionPreference() {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

export function Hero() {
  const reduceMotion = useSyncExternalStore(subscribeMotion, getMotionPreference, () => false)

  return (
    <section
      id="hero"
      className="relative isolate min-h-screen overflow-hidden bg-[#080808] text-white"
    >
      {/* Cinematic background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background:
            'radial-gradient(ellipse at 80% 45%, #351305 0%, transparent 48%), radial-gradient(ellipse at 10% 90%, #210508 0%, transparent 40%)',
        }}
      />

      {/* Background grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 opacity-[0.06]"
        style={{
          backgroundImage:
            'linear-gradient(#ffffff 1px, transparent 1px), linear-gradient(90deg, #ffffff 1px, transparent 1px)',
          backgroundSize: '65px 65px',
        }}
      />

      <div className="mx-auto grid min-h-screen max-w-[1500px] items-center gap-6 px-6 pb-16 pt-24 lg:grid-cols-[1fr_1.1fr] lg:px-16">

        {/* Introduction */}
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, x: -35 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.9 }}
          className="relative z-10"
        >
          <div className="mb-8 inline-flex items-center gap-3 rounded-full border border-orange-500/25 bg-orange-500/5 px-4 py-2">
            <span className="h-2 w-2 rounded-full bg-green-400" />
            <span className="text-xs tracking-wider text-orange-200">
              AVAILABLE FOR OPPORTUNITIES
            </span>
          </div>

          <p className="mb-5 font-mono text-sm tracking-[0.3em] text-orange-400">
            HELLO, WORLD. I AM
          </p>

          <h1 className="text-[clamp(3rem,6vw,6.5rem)] font-black leading-[0.9] tracking-[-0.06em]">
            MUZAMIL
            <br />
            <span className="bg-gradient-to-r from-orange-300 via-orange-500 to-red-600 bg-clip-text text-transparent">
              ARSHID.
            </span>
          </h1>

          <div className="my-7 h-px w-24 bg-gradient-to-r from-orange-500 to-transparent" />

          <h2 className="max-w-xl text-xl font-medium leading-relaxed text-zinc-200 sm:text-2xl">
            Full-Stack Development
            <span className="text-orange-500"> / </span>
            Cybersecurity
            <span className="text-orange-500"> / </span>
            AI
          </h2>

          <p className="mt-5 max-w-lg text-base leading-relaxed text-zinc-400">
            Computer Science and Engineering student passionate
            about building secure, intelligent and cloud-powered
            digital experiences.
          </p>

          <div className="mt-5 flex items-center gap-2 text-sm text-zinc-400">
            <MapPin className="h-4 w-4 text-orange-500" />
            Pulwama, Jammu &amp; Kashmir, India
          </div>

          {/* Buttons */}
          <div className="mt-9 flex flex-wrap gap-3">
            <a
              href="#projects"
              className="group inline-flex items-center gap-3 rounded-lg bg-orange-500 px-6 py-4 text-sm font-bold text-black transition hover:bg-orange-400"
            >
              Explore My Work
              <ArrowUpRight className="h-4 w-4 transition group-hover:-translate-y-1 group-hover:translate-x-1" />
            </a>

            <a
              href="/resume.pdf"
              download
              className="inline-flex items-center gap-3 rounded-lg border border-white/15 bg-white/5 px-6 py-4 text-sm font-medium transition hover:border-orange-500"
            >
              <Download className="h-4 w-4" />
              Resume
            </a>
          </div>

          {/* Social links */}
          <div className="mt-8 flex items-center gap-4">
            <a
              href="https://github.com/bhat-muzamil56"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="rounded-full border border-white/10 p-3 text-zinc-400 transition hover:border-orange-500 hover:text-orange-400"
            >
              <Github className="h-5 w-5" />
            </a>

            <a
              href="mailto:inanbhat56@gmail.com"
              aria-label="Email"
              className="rounded-full border border-white/10 p-3 text-zinc-400 transition hover:border-orange-500 hover:text-orange-400"
            >
              <Mail className="h-5 w-5" />
            </a>

            <a
              href="#contact"
              className="text-sm text-zinc-400 transition hover:text-orange-400"
            >
              Get in touch
            </a>
          </div>
        </motion.div>

        {/* Interactive 3D illustration */}
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2 }}
          className="relative h-[380px] sm:h-[500px] lg:h-[580px]"
        >
          <div className="absolute left-1/2 top-1/2 -z-10 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-orange-600/15 blur-[100px]" />

          {false ? (
            <div className="flex h-full items-center justify-center font-mono text-3xl text-orange-400">
              {'<MUZAMIL.DEV />'}
            </div>
          ) : (
            <div className="relative h-full w-full overflow-hidden rounded-3xl">
  <Image
    src="/portrait.png"
    alt="Muzamil Arshid"
    fill
    priority
    sizes="(max-width: 768px) 100vw, 50vw"
    className="object-contain object-center" style={{ maskImage: "radial-gradient(ellipse 65% 75% at 50% 48%, black 55%, transparent 100%)" }}
  />
  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#080808] via-transparent to-transparent" />
</div>
          )}

          <div className="absolute bottom-3 left-0 right-0 text-center">
            <p className="font-mono text-[10px] tracking-[0.25em] text-zinc-500">
              DEVELOPER / CREATOR / INNOVATOR
            </p>
          </div>

          <div className="absolute right-0 top-4 rounded-lg border border-white/10 bg-black/50 px-4 py-3 backdrop-blur-md">
            <p className="font-mono text-[10px] text-orange-400">
              SYSTEM ONLINE
            </p>
            <p className="mt-1 text-xs text-zinc-400">
              Build. Learn. Innovate.
            </p>
          </div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <a
        href="#about"
        className="absolute bottom-6 left-1/2 flex -translate-x-1/2 flex-col items-center gap-2 text-zinc-500 transition hover:text-orange-400"
      >
        <span className="font-mono text-[10px] tracking-[0.3em]">
          SCROLL TO EXPLORE
        </span>
        <ArrowDown className="h-5 w-5" />
      </a>
    </section>
  )
}



