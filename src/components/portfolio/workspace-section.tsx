
'use client'

import dynamic from 'next/dynamic'
import { motion } from 'framer-motion'
import { Code2, Cpu, ShieldCheck, Cloud } from 'lucide-react'

const WorkspaceScene = dynamic(
  () => import('./workspace'),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-full items-center justify-center">
        <span className="animate-pulse font-mono text-sm tracking-widest text-orange-400">
          INITIALIZING 3D WORKSPACE...
        </span>
      </div>
    ),
  }
)

const technologies = [
  { icon: Code2, label: 'Development' },
  { icon: ShieldCheck, label: 'Cybersecurity' },
  { icon: Cloud, label: 'Cloud Computing' },
  { icon: Cpu, label: 'Artificial Intelligence' },
]

export function WorkspaceSection() {
  return (
    <section
      id="workspace"
      className="relative isolate overflow-hidden bg-[#080808] px-6 py-24 text-white md:py-32"
    >
      {/* Background */}
      <div
        className="pointer-events-none absolute inset-0 -z-10 opacity-30"
        style={{
          backgroundImage:
            'linear-gradient(#ffffff0a 1px, transparent 1px), linear-gradient(90deg, #ffffff0a 1px, transparent 1px)',
          backgroundSize: '60px 60px',
        }}
      />

      <div className="pointer-events-none absolute left-1/2 top-1/2 -z-10 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-orange-600/15 blur-[150px]" />

      <div className="mx-auto max-w-7xl">

        {/* Section heading */}
        <motion.div
          initial={false}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <p className="mb-5 font-mono text-xs tracking-[0.4em] text-orange-400">
            01 / BEHIND THE CODE
          </p>

          <h2 className="text-4xl font-black tracking-tight sm:text-6xl md:text-7xl">
            MY DIGITAL
            <span className="block bg-gradient-to-r from-orange-300 via-orange-500 to-red-600 bg-clip-text text-transparent">
              WORKSPACE.
            </span>
          </h2>

          <p className="mx-auto mt-6 max-w-xl text-sm leading-relaxed text-zinc-400 md:text-base">
            Where ideas become applications, curiosity becomes
            innovation, and technology meets creativity.
          </p>
        </motion.div>

        {/* Interactive 3D scene */}
        <div className="relative mt-12 overflow-hidden rounded-[32px] border border-white/10 bg-black/30">

          <div className="absolute left-5 top-5 z-10 flex items-center gap-2 rounded-full border border-orange-500/20 bg-black/70 px-4 py-2">
            <span className="h-2 w-2 animate-pulse rounded-full bg-green-400" />
            <span className="font-mono text-[10px] tracking-widest text-orange-300">
              WORKSPACE ONLINE
            </span>
          </div>

          <div className="h-[400px] w-full md:h-[620px]">
            <WorkspaceScene />
          </div>

          <div className="absolute bottom-5 left-0 right-0 text-center">
            <p className="font-mono text-[10px] tracking-[0.25em] text-zinc-500">
              MOVE YOUR CURSOR TO INTERACT
            </p>
          </div>
        </div>

        {/* Technology cards */}
        <div className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-4">
          {technologies.map(({ icon: Icon, label }) => (
            <div
              key={label}
              className="group flex flex-col items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.03] p-6 text-center transition-all duration-300 hover:-translate-y-2 hover:border-orange-500/50 hover:bg-orange-500/5"
            >
              <Icon className="h-7 w-7 text-orange-400 transition-transform group-hover:scale-110" />

              <span className="text-sm font-medium text-zinc-300">
                {label}
              </span>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <a
            href="#projects"
            className="inline-flex rounded-full bg-orange-500 px-8 py-4 text-sm font-bold text-black transition-all hover:scale-105 hover:bg-orange-400"
          >
            Discover My Projects ↗
          </a>
        </div>

      </div>
    </section>
  )
}
