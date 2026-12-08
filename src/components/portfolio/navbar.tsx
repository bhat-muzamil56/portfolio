
'use client'

import { useEffect, useState, useSyncExternalStore } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useTheme } from 'next-themes'
import {
  Sun,
  Moon,
  Menu,
  X,
  ArrowUpRight,
  ChevronDown,
} from 'lucide-react'

const navLinks = [
  { label: 'Home', href: '#hero' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
]

const moreLinks = [
  { label: 'Tech Stack', href: '#techstack' },
  { label: 'Education', href: '#education' },
  { label: 'Certifications', href: '#certifications' },
  { label: 'Achievements', href: '#achievements' },
  { label: 'Languages', href: '#languages' },
]

const allLinks = [
  ...navLinks,
  ...moreLinks,
  { label: 'Contact', href: '#contact' },
]

const emptySubscribe = () => () => {}

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [moreOpen, setMoreOpen] = useState(false)
  const [active, setActive] = useState('#hero')

  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  )

  const reduceMotion = useSyncExternalStore(
    (callback) => {
      const query = window.matchMedia(
        '(prefers-reduced-motion: reduce)'
      )
      query.addEventListener('change', callback)
      return () => query.removeEventListener('change', callback)
    },
    () => window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches,
    () => false
  )

  const { resolvedTheme, setTheme } = useTheme()

  useEffect(() => {
    const updateActive = () => {
      let current = '#hero'
      let closest = -Infinity

      allLinks.forEach((link) => {
        const section = document.getElementById(
          link.href.slice(1)
        )

        if (section) {
          const top = section.getBoundingClientRect().top

          if (top <= 160 && top > closest) {
            closest = top
            current = link.href
          }
        }
      })

      setActive(current)
    }

    updateActive()

    window.addEventListener('scroll', updateActive, {
      passive: true,
    })

    return () =>
      window.removeEventListener('scroll', updateActive)
  }, [])

  useEffect(() => {
    const closeMenus = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMoreOpen(false)
        setMobileOpen(false)
      }
    }

    window.addEventListener('keydown', closeMenus)

    return () =>
      window.removeEventListener('keydown', closeMenus)
  }, [])

  function navigate(href: string) {
    setActive(href)
    setMobileOpen(false)
    setMoreOpen(false)
  }

  return (
    <header className="fixed inset-x-0 top-4 z-50 px-4 sm:top-5">
      <motion.nav
        initial={false}
        animate={{ opacity: 1, y: 0 }}
        className="relative mx-auto max-w-6xl rounded-full border border-white/10 bg-[#0d0d0d]/85 px-4 py-3 text-white shadow-[0_8px_40px_rgba(0,0,0,0.4)] backdrop-blur-2xl sm:px-6"
        aria-label="Main navigation"
      >
        <div className="flex items-center justify-between gap-4">

          {/* Personal logo */}
          <a
            href="#hero"
            onClick={() => navigate('#hero')}
            className="flex shrink-0 items-center gap-3"
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-orange-500/30 bg-orange-500/10 text-xl font-black text-orange-400">
              M.
            </div>

            <div className="hidden sm:block">
              <p className="text-sm font-bold tracking-wide">
                MUZAMIL<span className="text-orange-500">.</span>
              </p>
              <p className="font-mono text-[9px] tracking-[0.2em] text-zinc-500">
                PORTFOLIO
              </p>
            </div>
          </a>

          {/* Desktop navigation */}
          <div className="hidden items-center gap-1 lg:flex">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => navigate(link.href)}
                aria-current={
                  active === link.href ? 'location' : undefined
                }
                className={`relative rounded-full px-4 py-2.5 text-sm font-medium transition-colors ${
                  active === link.href
                    ? 'text-orange-400'
                    : 'text-zinc-400 hover:text-white'
                }`}
              >
                {active === link.href && (
                  <motion.span
                    layoutId={
                      reduceMotion ? undefined : 'activeNav'
                    }
                    transition={
                      reduceMotion
                        ? { duration: 0 }
                        : { type: 'spring', stiffness: 350, damping: 30 }
                    }
                    className="absolute inset-0 rounded-full border border-orange-500/15 bg-orange-500/10"
                  />
                )}

                <span className="relative z-10">
                  {link.label}
                </span>
              </a>
            ))}

            {/* More dropdown */}
            <div className="relative">
              <button
                type="button"
                onClick={() => setMoreOpen(!moreOpen)}
                aria-expanded={moreOpen}
                aria-controls="more-navigation"
                className={`flex items-center gap-1 rounded-full px-4 py-2.5 text-sm transition-colors ${
                  moreLinks.some((link) => link.href === active)
                    ? 'text-orange-400'
                    : 'text-zinc-400 hover:text-white'
                }`}
              >
                More
                <ChevronDown
                  className={`h-4 w-4 transition-transform ${
                    moreOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>

              <AnimatePresence>
                {moreOpen && (
                  <motion.div
                    id="more-navigation"
                    initial={{
                      opacity: reduceMotion ? 1 : 0,
                      y: reduceMotion ? 0 : 8,
                    }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    transition={{
                      duration: reduceMotion ? 0 : 0.2,
                    }}
                    className="absolute right-0 top-14 w-52 rounded-2xl border border-white/10 bg-[#141414] p-2 shadow-2xl"
                  >
                    {moreLinks.map((link) => (
                      <a
                        key={link.href}
                        href={link.href}
                        onClick={() => navigate(link.href)}
                        className="block rounded-xl px-4 py-3 text-sm text-zinc-400 transition-colors hover:bg-orange-500/10 hover:text-orange-400"
                      >
                        {link.label}
                      </a>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>

          {/* Right controls */}
          <div className="flex items-center gap-2">

            {/* Theme toggle */}
            <button
              type="button"
              disabled={!mounted}
              onClick={() =>
                setTheme(
                  resolvedTheme === 'dark' ? 'light' : 'dark'
                )
              }
              aria-label="Toggle colour theme"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-zinc-400 transition-colors hover:border-orange-500/40 hover:text-orange-400"
            >
              {mounted && resolvedTheme === 'dark' ? (
                <Sun className="h-4 w-4" />
              ) : (
                <Moon className="h-4 w-4" />
              )}
            </button>

            {/* Contact button */}
            <a
              href="#contact"
              onClick={() => navigate('#contact')}
              className="hidden items-center gap-2 rounded-full bg-orange-500 px-5 py-3 text-sm font-bold text-black transition-colors hover:bg-orange-400 lg:flex"
            >
              Let's Talk
              <ArrowUpRight className="h-4 w-4" />
            </a>

            {/* Mobile menu button */}
            <button
              type="button"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={mobileOpen}
              aria-controls="mobile-navigation"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-white lg:hidden"
            >
              {mobileOpen ? (
                <X className="h-5 w-5" />
              ) : (
                <Menu className="h-5 w-5" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile navigation */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              id="mobile-navigation"
              initial={{
                opacity: reduceMotion ? 1 : 0,
                y: reduceMotion ? 0 : -10,
              }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{
                duration: reduceMotion ? 0 : 0.2,
              }}
              className="absolute inset-x-0 top-[calc(100%+12px)] max-h-[75dvh] overflow-y-auto rounded-3xl border border-white/10 bg-[#101010]/95 p-4 shadow-2xl backdrop-blur-2xl lg:hidden"
            >
              {allLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => navigate(link.href)}
                  className={`mb-1 block rounded-xl px-4 py-3 text-sm font-medium transition-colors ${
                    active === link.href
                      ? 'bg-orange-500/10 text-orange-400'
                      : 'text-zinc-400 hover:bg-white/5 hover:text-white'
                  }`}
                >
                  {link.label}
                </a>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </motion.nav>
    </header>
  )
}
