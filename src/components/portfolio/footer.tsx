
'use client'

import type { MouseEvent } from 'react'
import {
  Terminal,
  Github,
  Mail,
  ArrowUpRight,
  ArrowUp,
  Code2,
  MapPin,
  Heart,
  Sparkles,
  Globe,
  Layers,
  ShieldCheck,
  Cloud,
} from 'lucide-react'

const navigation = [
  { name: 'About Me', href: '#about' },
  { name: 'Projects', href: '#projects' },
  { name: 'Technical Skills', href: '#skills' },
  { name: 'Education', href: '#education' },
  { name: 'Certifications', href: '#certifications' },
  { name: 'Achievements', href: '#achievements' },
  { name: 'Languages', href: '#languages' },
  { name: 'Contact', href: '#contact' },
]

const expertise = [
  { icon: Code2, name: 'Software Development' },
  { icon: Layers, name: 'Full Stack Development' },
  { icon: ShieldCheck, name: 'Cybersecurity' },
  { icon: Cloud, name: 'Cloud Computing' },
]

export function Footer() {
  const currentYear = new Date().getFullYear()

  function scrollToTop() {
    const reducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches

    window.scrollTo({
      top: 0,
      behavior: reducedMotion ? 'instant' : 'smooth',
    })
  }

  function handleMouseMove(
    event: MouseEvent<HTMLDivElement>
  ) {
    const rect =
      event.currentTarget.getBoundingClientRect()

    event.currentTarget.style.setProperty(
      '--mx',
      `${event.clientX - rect.left}px`
    )

    event.currentTarget.style.setProperty(
      '--my',
      `${event.clientY - rect.top}px`
    )
  }

  return (
    <footer className="relative isolate overflow-hidden border-t border-white/10 bg-[#080808]">

      <style>{`
        @keyframes footerFloat {
          0%, 100% {
            transform: translateY(0) rotate(-5deg);
          }
          50% {
            transform: translateY(-12px) rotate(5deg);
          }
        }

        @keyframes footerOrbit {
          from {
            transform: rotate(0deg);
          }
          to {
            transform: rotate(360deg);
          }
        }

        @keyframes footerShine {
          0%, 100% {
            background-position: 0% 50%;
          }
          50% {
            background-position: 100% 50%;
          }
        }

        @keyframes footerGlow {
          0%, 100% {
            opacity: 0.3;
          }
          50% {
            opacity: 0.8;
          }
        }

        .footer-float {
          animation: footerFloat 6s ease-in-out infinite;
        }

        .footer-orbit {
          animation: footerOrbit 22s linear infinite;
        }

        .footer-shine {
          background-size: 200% 200%;
          animation: footerShine 8s ease infinite;
        }

        .footer-glow {
          animation: footerGlow 5s ease-in-out infinite;
        }

        @media (prefers-reduced-motion: reduce) {
          .footer-float,
          .footer-orbit,
          .footer-shine,
          .footer-glow {
            animation: none !important;
          }
        }
      `}</style>

      {/* Ambient background */}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-40 top-0 -z-10 h-[500px] w-[500px] rounded-full bg-orange-500/[0.05] blur-[150px]"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 bottom-0 -z-10 h-[500px] w-[500px] rounded-full bg-orange-600/[0.04] blur-[150px]"
      />

      <div className="mx-auto max-w-7xl px-5 pt-16 sm:px-8 sm:pt-24">

        {/* Final collaboration banner */}

        <div
          onMouseMove={handleMouseMove}
          className="group relative overflow-hidden rounded-[32px] border border-orange-500/20 bg-gradient-to-br from-[#211309] via-[#111111] to-[#090909] p-7 sm:p-12"
        >

          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
            style={{
              background:
                'radial-gradient(350px circle at var(--mx, 50%) var(--my, 50%), #f9731618, transparent 75%)',
            }}
          />

          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-20"
            style={{
              backgroundImage: `
                linear-gradient(#ffffff08 1px, transparent 1px),
                linear-gradient(90deg, #ffffff08 1px, transparent 1px)
              `,
              backgroundSize: '35px 35px',
            }}
          />

          <div className="relative grid items-center gap-8 md:grid-cols-3">

            <div className="md:col-span-2">

              <div className="mb-5 flex items-center gap-3">

                <Sparkles className="h-4 w-4 text-orange-400" />

                <span className="font-mono text-[10px] tracking-[0.2em] text-orange-400">
                  THE NEXT CHAPTER
                </span>

              </div>

              <h2 className="text-3xl font-black tracking-tight text-white sm:text-5xl">

                Have something

                <span className="block text-orange-400">
                  amazing in mind?
                </span>

              </h2>

              <p className="mt-5 max-w-lg text-sm leading-relaxed text-zinc-400">
                I am always interested in learning,
                solving meaningful problems and
                collaborating on innovative technology.
                Let&apos;s turn ideas into reality.
              </p>

              <a
                href="#contact"
                className="mt-7 inline-flex items-center gap-3 rounded-xl bg-gradient-to-r from-orange-500 to-orange-600 px-6 py-4 text-sm font-bold text-white shadow-[0_0_30px_#f9731625] transition-all hover:shadow-[0_0_40px_#f9731640]"
              >

                Start a Conversation

                <ArrowUpRight className="h-4 w-4" />

              </a>

            </div>

            {/* Floating developer emblem */}

            <div
              aria-hidden="true"
              className="relative flex h-56 items-center justify-center sm:h-64"
            >

              <div className="footer-glow absolute h-40 w-40 rounded-full bg-orange-500/20 blur-[60px]" />

              <div className="footer-orbit absolute h-52 w-52 rounded-full border border-dashed border-orange-500/30">

                <span className="absolute left-1/2 top-0 h-2.5 w-2.5 rounded-full bg-orange-400 shadow-[0_0_15px_#fb923c]" />

                <span className="absolute bottom-0 left-1/2 h-2 w-2 rounded-full bg-orange-400" />

              </div>

              <div className="absolute h-40 w-40 rounded-full border border-orange-500/15" />

              <div className="footer-float relative flex h-28 w-28 items-center justify-center rounded-[30px] border border-orange-400/40 bg-gradient-to-br from-[#603717] to-[#100c09] shadow-[0_20px_50px_#00000090,0_0_30px_#f9731620]">

                <Terminal
                  className="h-14 w-14 text-orange-300"
                  strokeWidth={1.5}
                />

              </div>

            </div>

          </div>

        </div>

        {/* Main footer content */}

        <div className="grid gap-12 py-16 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">

          {/* Personal branding */}

          <div>

            <button
              type="button"
              onClick={scrollToTop}
              className="group flex items-center gap-3 text-left"
              aria-label="Return to top"
            >

              <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-orange-500/30 bg-orange-500/10">

                <Terminal className="h-6 w-6 text-orange-400" />

              </div>

              <span className="text-xl font-black text-white">

                <span className="text-orange-400">
                  {'<'}
                </span>

                Muzamil

                <span className="text-orange-400">
                  {' />'}
                </span>

              </span>

            </button>

            <p className="mt-5 max-w-xs text-sm leading-relaxed text-zinc-500">
              Computer Science and Engineering student
              passionate about building digital solutions,
              exploring emerging technologies and
              continuous learning.
            </p>

            <div className="mt-6 flex items-center gap-2">

              <MapPin className="h-4 w-4 text-orange-400" />

              <span className="text-xs text-zinc-400">
                Pulwama, J&amp;K, India
              </span>

            </div>

            <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-emerald-500/20 bg-emerald-500/5 px-3 py-2">

              <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400 motion-reduce:animate-none" />

              <span className="text-[10px] font-medium text-emerald-400">
                Open to Internships
              </span>

            </div>

          </div>

          {/* Quick navigation */}

          <div>

            <h3 className="mb-6 font-mono text-xs font-semibold tracking-widest text-orange-400">
              EXPLORE
            </h3>

            <nav
              aria-label="Footer navigation"
              className="grid grid-cols-2 gap-x-4 gap-y-4"
            >

              {navigation.map((item) => (

                <a
                  key={item.name}
                  href={item.href}
                  className="group flex items-center gap-1 text-xs text-zinc-400 transition-colors hover:text-orange-400"
                >

                  {item.name}

                  <ArrowUpRight className="h-3 w-3 shrink-0 opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100" />

                </a>

              ))}

            </nav>

          </div>

          {/* Expertise */}

          <div>

            <h3 className="mb-6 font-mono text-xs font-semibold tracking-widest text-orange-400">
              AREAS OF INTEREST
            </h3>

            <div className="space-y-5">

              {expertise.map((item) => (

                <div
                  key={item.name}
                  className="flex items-center gap-3"
                >

                  <item.icon className="h-4 w-4 shrink-0 text-orange-400/80" />

                  <span className="text-xs text-zinc-400">
                    {item.name}
                  </span>

                </div>

              ))}

            </div>

          </div>

          {/* Social connections */}

          <div>

            <h3 className="mb-6 font-mono text-xs font-semibold tracking-widest text-orange-400">
              CONNECT WITH ME
            </h3>

            <div className="space-y-3">

              <a
                href="https://github.com/bhat-muzamil56"
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.02] p-4 transition-all hover:border-orange-500/30 hover:bg-orange-500/5"
              >

                <Github className="h-5 w-5 shrink-0 text-zinc-300 group-hover:text-orange-400" />

                <div className="min-w-0 flex-1">

                  <p className="text-sm font-semibold text-white">
                    GitHub
                  </p>

                  <p className="mt-1 break-all text-[10px] text-zinc-500">
                    bhat-muzamil56
                  </p>

                </div>

                <ArrowUpRight className="h-4 w-4 shrink-0 text-zinc-500 group-hover:text-orange-400" />

              </a>

              <a
                href="mailto:inanbhat56@gmail.com"
                className="group flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.02] p-4 transition-all hover:border-orange-500/30 hover:bg-orange-500/5"
              >

                <Mail className="h-5 w-5 shrink-0 text-zinc-300 group-hover:text-orange-400" />

                <div className="min-w-0 flex-1">

                  <p className="text-sm font-semibold text-white">
                    Email
                  </p>

                  <p className="mt-1 break-all text-[10px] text-zinc-500">
                    inanbhat56@gmail.com
                  </p>

                </div>

                <ArrowUpRight className="h-4 w-4 shrink-0 text-zinc-500 group-hover:text-orange-400" />

              </a>

            </div>

          </div>

        </div>

        {/* Cinematic name signature */}

        <div className="relative border-t border-white/10 pt-12">

          <div className="mb-6 flex flex-wrap items-center justify-between gap-4">

            <div className="flex items-center gap-2">

              <Globe className="h-4 w-4 text-orange-400" />

              <span className="font-mono text-[9px] tracking-[0.2em] text-zinc-500">
                DESIGNED WITH PURPOSE
              </span>

            </div>

            <button
              type="button"
              onClick={scrollToTop}
              className="group flex items-center gap-3 rounded-full border border-white/10 bg-[#111111] py-2 pl-4 pr-2 transition-colors hover:border-orange-500/40"
            >

              <span className="font-mono text-[10px] tracking-wider text-zinc-400">
                BACK TO TOP
              </span>

              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-orange-500/10 text-orange-400 transition-all group-hover:bg-orange-500 group-hover:text-white">

                <ArrowUp className="h-4 w-4" />

              </span>

            </button>

          </div>

          <div className="relative py-5 text-center">

            <p
              className="footer-shine select-none bg-gradient-to-r from-zinc-800 via-orange-400 to-zinc-800 bg-clip-text font-black leading-none tracking-[-0.06em] text-transparent"
              style={{
                fontSize: 'clamp(2rem, 10vw, 10rem)',
              }}
            >
              MUZAMIL ARSHID
            </p>

            <div className="mx-auto mt-7 h-px w-3/4 bg-gradient-to-r from-transparent via-orange-500/50 to-transparent" />

          </div>

          <div className="mt-5 text-center">

            <p className="font-mono text-[9px] tracking-[0.25em] text-zinc-500 sm:text-[11px]">
              ENGINEER · DEVELOPER · LIFELONG LEARNER
            </p>

          </div>

        </div>

        {/* Copyright and credits */}

        <div className="mt-12 flex flex-col items-center justify-between gap-5 border-t border-white/10 py-7 text-center sm:flex-row sm:text-left">

          <p
            suppressHydrationWarning
            className="text-[11px] text-zinc-500"
          >
            &copy; {currentYear} Muzamil Arshid.
            All rights reserved.
          </p>

          <div className="flex items-center gap-2">

            <span className="text-[11px] text-zinc-500">
              Designed &amp; Developed with
            </span>

            <Heart className="h-3.5 w-3.5 fill-orange-500/20 text-orange-400" />

            <span className="text-[11px] font-medium text-zinc-300">
              Passion
            </span>

          </div>

          <div className="flex items-center gap-2">

            <span className="h-1.5 w-1.5 rounded-full bg-orange-400" />

            <span className="font-mono text-[9px] tracking-wider text-zinc-500">
              PORTFOLIO V2.0
            </span>

          </div>

        </div>

      </div>

    </footer>
  )
}
