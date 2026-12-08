
'use client'

import { useState } from 'react'
import {
  Layout,
  Server,
  Database,
  Shield,
  Cloud,
  Cpu,
  ArrowUpRight,
  Activity,
  Layers,
  Radio,
  Zap,
} from 'lucide-react'

const techStack = [
  {
    id: 'frontend',
    number: '01',
    category: 'Frontend',
    icon: Layout,
    color: '#fb923c',
    description:
      'Responsive interfaces, modern web applications and interactive digital experiences.',
    items: [
      'HTML5',
      'CSS3',
      'JavaScript',
      'TypeScript',
      'Tailwind CSS',
      'Next.js',
      'React',
    ],
    x: 50,
    y: 14,
  },
  {
    id: 'backend',
    number: '02',
    category: 'Backend',
    icon: Server,
    color: '#22d3ee',
    description:
      'Application logic, server-side development and database integration.',
    items: [
      'Python',
      'Flask',
      'Node.js',
      'Prisma',
    ],
    x: 85,
    y: 38,
  },
  {
    id: 'database',
    number: '03',
    category: 'Database',
    icon: Database,
    color: '#a78bfa',
    description:
      'Structured data management, relational databases and persistent application storage.',
    items: [
      'SQL',
      'SQLite',
      'PostgreSQL',
    ],
    x: 72,
    y: 79,
  },
  {
    id: 'security',
    number: '04',
    category: 'Cybersecurity',
    icon: Shield,
    color: '#f87171',
    description:
      'Network analysis, security fundamentals and vulnerability assessment.',
    items: [
      'Kali Linux',
      'Wireshark',
      'Nmap',
      'Vulnerability Assessment',
    ],
    x: 28,
    y: 79,
  },
  {
    id: 'cloud',
    number: '05',
    category: 'Cloud',
    icon: Cloud,
    color: '#34d399',
    description:
      'Cloud-powered infrastructure, authentication, storage and application deployment.',
    items: [
      'Supabase',
      'Vercel',
      'Cloud Computing',
    ],
    x: 15,
    y: 38,
  },
]

export function TechStack() {
  const [active, setActive] = useState('frontend')

  const selected =
    techStack.find((item) => item.id === active) ??
    techStack[0]

  const SelectedIcon = selected.icon

  const totalTechnologies = techStack.reduce(
    (total, group) => total + group.items.length,
    0
  )

  return (
    <section
      id="techstack"
      className="relative isolate scroll-mt-28 overflow-hidden bg-[#090909] py-24 sm:py-32"
    >
      <style>{`
        @keyframes stackOrbit {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }

        @keyframes stackEnergy {
          to { stroke-dashoffset: -40; }
        }

        @keyframes stackPulse {
          0%, 100% { opacity: 0.35; }
          50% { opacity: 0.9; }
        }

        @keyframes stackReveal {
          from {
            opacity: 0;
            transform: translateY(8px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .stack-orbit {
          animation: stackOrbit 28s linear infinite;
        }

        .stack-orbit-reverse {
          animation: stackOrbit 40s linear infinite reverse;
        }

        .stack-energy {
          animation: stackEnergy 2s linear infinite;
        }

        .stack-pulse {
          animation: stackPulse 3s ease-in-out infinite;
        }

        .stack-reveal {
          animation: stackReveal 0.35s ease-out both;
        }

        @media (prefers-reduced-motion: reduce) {
          .stack-orbit,
          .stack-orbit-reverse,
          .stack-energy,
          .stack-pulse,
          .stack-reveal {
            animation: none !important;
          }
        }
      `}</style>

      {/* Ambient background */}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background:
            'radial-gradient(ellipse at 30% 50%, rgba(249,115,22,0.06), transparent 55%)',
        }}
      />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">

        {/* Section heading */}

        <div className="mb-14">

          <div className="mb-5 flex items-center gap-3">

            <span className="h-px w-10 bg-orange-500" />

            <span className="font-mono text-xs tracking-[0.25em] text-orange-400">
              TECHNOLOGY ECOSYSTEM
            </span>

          </div>

          <h2 className="text-4xl font-black tracking-tight text-white sm:text-6xl">
            Built with

            <span className="block bg-gradient-to-r from-orange-300 via-orange-500 to-red-600 bg-clip-text text-transparent">
              Purpose.
            </span>
          </h2>

          <p className="mt-5 max-w-2xl text-sm leading-relaxed text-zinc-400 sm:text-base">
            Explore the connected technologies behind my
            applications, from frontend experiences to
            cloud infrastructure and cybersecurity.
          </p>

        </div>

        {/* Main technology console */}

        <div className="overflow-hidden rounded-[28px] border border-white/10 bg-[#0e0e0e]">

          {/* Console header */}

          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 px-5 py-5 sm:px-7">

            <div className="flex items-center gap-3">

              <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-orange-500/20 bg-orange-500/10">

                <Cpu className="h-5 w-5 text-orange-400" />

              </div>

              <div>

                <p className="text-sm font-semibold text-white">
                  Technology Architecture
                </p>

                <p className="mt-1 font-mono text-[10px] tracking-widest text-zinc-500">
                  INTERACTIVE SYSTEM MAP
                </p>

              </div>

            </div>

            <div className="flex items-center gap-2 rounded-full border border-emerald-500/20 bg-emerald-500/5 px-4 py-2">

              <span className="stack-pulse h-2 w-2 rounded-full bg-emerald-400" />

              <span className="font-mono text-[10px] tracking-widest text-emerald-400">
                INTERACTIVE
              </span>

            </div>

          </div>

          <div className="grid lg:grid-cols-[1.3fr_1fr]">

            {/* Orbital visualization */}

            <div className="relative flex min-w-0 flex-col items-center justify-center overflow-hidden border-b border-white/10 p-3 sm:p-8 lg:border-b-0 lg:border-r">

              {/* Grid background */}

              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 opacity-30"
                style={{
                  backgroundImage:
                    'linear-gradient(rgba(255,255,255,0.035) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.035) 1px, transparent 1px)',
                  backgroundSize: '32px 32px',
                }}
              />

              <div className="relative aspect-square w-full max-w-[520px]">

                {/* Central glow */}

                <div className="pointer-events-none absolute left-1/2 top-1/2 h-[45%] w-[45%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-orange-500/[0.07] blur-[60px]" />

                {/* Orbital rings */}

                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-[8%] rounded-full border border-white/[0.06]"
                />

                <div
                  aria-hidden="true"
                  className="stack-orbit pointer-events-none absolute inset-[15%] rounded-full border border-dashed border-orange-500/20"
                >
                  <span className="absolute left-1/2 top-0 h-2 w-2 rounded-full bg-orange-400 shadow-[0_0_15px_#f97316]" />
                </div>

                <div
                  aria-hidden="true"
                  className="stack-orbit-reverse pointer-events-none absolute inset-[25%] rounded-full border border-dashed border-white/15"
                >
                  <span className="absolute bottom-0 left-1/2 h-1.5 w-1.5 rounded-full bg-orange-300 shadow-[0_0_12px_#f97316]" />
                </div>

                {/* Energy connections */}

                <svg
                  aria-hidden="true"
                  viewBox="0 0 100 100"
                  className="pointer-events-none absolute inset-0 h-full w-full"
                >

                  {techStack.map((group) => (

                    <g key={group.id}>

                      <line
                        x1="50"
                        y1="50"
                        x2={group.x}
                        y2={group.y}
                        stroke={group.color}
                        strokeWidth="0.25"
                        opacity="0.2"
                      />

                      <line
                        x1="50"
                        y1="50"
                        x2={group.x}
                        y2={group.y}
                        stroke={group.color}
                        strokeWidth={
                          active === group.id
                            ? '0.65'
                            : '0.25'
                        }
                        strokeDasharray="2 3"
                        strokeLinecap="round"
                        opacity={
                          active === group.id
                            ? 0.95
                            : 0.25
                        }
                        className="stack-energy"
                      />

                    </g>

                  ))}

                </svg>

                {/* Central processor */}

                <div className="absolute left-1/2 top-1/2 z-10 flex h-[22%] w-[22%] -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center rounded-[24%] border border-orange-500/40 bg-[#1c120b] shadow-[0_0_45px_rgba(249,115,22,0.18)]">

                  <Cpu className="h-[35%] w-[35%] text-orange-400" />

                  <span className="mt-2 font-mono text-[8px] font-bold tracking-widest text-orange-300 sm:text-[10px]">
                    CORE
                  </span>

                </div>

                {/* Interactive technology nodes */}

                {techStack.map((group) => {
                  const Icon = group.icon
                  const isActive = active === group.id

                  return (
                    <button
                      key={group.id}
                      type="button"
                      aria-label={`Explore ${group.category} technologies`}
                      aria-pressed={isActive}
                      onClick={() => setActive(group.id)}
                      className="group absolute z-20 flex -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center focus-visible:outline-none"
                      style={{
                        left: `${group.x}%`,
                        top: `${group.y}%`,
                      }}
                    >

                      <div
                        className={`flex h-12 w-12 items-center justify-center rounded-2xl border transition-all duration-300 group-focus-visible:ring-2 group-focus-visible:ring-orange-400 motion-safe:group-hover:scale-110 sm:h-[72px] sm:w-[72px] ${
                          isActive
                            ? 'scale-105'
                            : ''
                        }`}
                        style={{
                          color: group.color,
                          backgroundColor: '#141414',
                          borderColor: isActive
                            ? group.color
                            : `${group.color}40`,
                          boxShadow: isActive
                            ? `0 0 28px ${group.color}35, inset 0 0 15px ${group.color}10`
                            : 'none',
                        }}
                      >

                        <Icon className="h-5 w-5 sm:h-8 sm:w-8" />

                      </div>

                      <span
                        className="mt-2 whitespace-nowrap font-mono text-[8px] font-medium sm:text-[10px]"
                        style={{
                          color: isActive
                            ? group.color
                            : '#a1a1aa',
                        }}
                      >
                        {group.category}
                      </span>

                    </button>
                  )
                })}

              </div>

              <div className="relative mb-3 flex items-center gap-2 text-center">

                <Radio className="h-3.5 w-3.5 text-orange-400" />

                <span className="font-mono text-[10px] tracking-wider text-zinc-500">
                  SELECT A NODE TO EXPLORE
                </span>

              </div>

            </div>

            {/* Dynamic information panel */}

            <div className="flex min-w-0 flex-col p-6 sm:p-9">

              <div className="mb-7 flex items-center justify-between">

                <span className="font-mono text-[10px] tracking-[0.2em] text-zinc-500">
                  MODULE / {selected.number}
                </span>

                <Activity
                  className="h-5 w-5"
                  style={{ color: selected.color }}
                />

              </div>

              <div
                key={selected.id}
                className="stack-reveal flex flex-1 flex-col"
              >

                <div
                  className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl border"
                  style={{
                    color: selected.color,
                    borderColor: `${selected.color}40`,
                    backgroundColor: `${selected.color}10`,
                  }}
                >

                  <SelectedIcon className="h-8 w-8" />

                </div>

                <h3 className="text-3xl font-bold tracking-tight text-white">

                  {selected.category}

                </h3>

                <p className="mt-4 text-sm leading-relaxed text-zinc-400">

                  {selected.description}

                </p>

                <div className="mb-4 mt-8 flex items-center justify-between">

                  <span className="font-mono text-[10px] tracking-[0.2em] text-zinc-500">
                    TECHNOLOGIES
                  </span>

                  <span
                    className="font-mono text-xs"
                    style={{ color: selected.color }}
                  >
                    {String(selected.items.length).padStart(2, '0')}
                  </span>

                </div>

                <div className="space-y-2">

                  {selected.items.map((item, index) => (

                    <div
                      key={item}
                      className="group flex items-center gap-3 rounded-xl border border-white/[0.07] bg-white/[0.02] px-4 py-3 transition-colors hover:border-orange-500/25 hover:bg-orange-500/[0.03]"
                    >

                      <span
                        className="font-mono text-[10px]"
                        style={{ color: selected.color }}
                      >
                        {String(index + 1).padStart(2, '0')}
                      </span>

                      <span className="flex-1 text-sm text-zinc-300">
                        {item}
                      </span>

                      <span
                        className="h-1.5 w-1.5 rounded-full"
                        style={{
                          backgroundColor: selected.color,
                        }}
                      />

                    </div>

                  ))}

                </div>

              </div>

              {/* Quick navigation */}

              <div className="mt-8 border-t border-white/10 pt-6">

                <p className="mb-3 font-mono text-[10px] tracking-widest text-zinc-500">
                  SWITCH MODULE
                </p>

                <div className="flex flex-wrap gap-2">

                  {techStack.map((group) => {
                    const Icon = group.icon

                    return (
                      <button
                        key={group.id}
                        type="button"
                        title={group.category}
                        aria-label={group.category}
                        aria-pressed={active === group.id}
                        onClick={() => setActive(group.id)}
                        className="flex h-10 w-10 items-center justify-center rounded-xl border transition-all duration-300 hover:brightness-125 focus-visible:outline-2 focus-visible:outline-orange-400"
                        style={{
                          color:
                            active === group.id
                              ? group.color
                              : '#71717a',
                          borderColor:
                            active === group.id
                              ? `${group.color}70`
                              : '#27272a',
                          backgroundColor:
                            active === group.id
                              ? `${group.color}15`
                              : '#141414',
                        }}
                      >

                        <Icon className="h-4 w-4" />

                      </button>
                    )
                  })}

                </div>

              </div>

            </div>

          </div>

          {/* Console footer */}

          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/10 px-5 py-5 sm:px-7">

            <div className="flex items-center gap-2">

              <Layers className="h-4 w-4 text-orange-400" />

              <span className="font-mono text-[10px] tracking-wider text-zinc-500">
                {techStack.length} MODULES / {totalTechnologies} TECHNOLOGIES
              </span>

            </div>

            <a
              href="#projects"
              className="inline-flex items-center gap-2 text-xs font-medium text-orange-400 transition-colors hover:text-orange-300"
            >

              View Projects

              <ArrowUpRight className="h-4 w-4" />

            </a>

          </div>

        </div>

        {/* Summary statistics */}

        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-3">

          {[
            {
              icon: Layers,
              value: '05',
              label: 'Technology Domains',
            },
            {
              icon: Cpu,
              value: String(totalTechnologies),
              label: 'Technologies & Platforms',
            },
            {
              icon: Zap,
              value: 'Full Stack',
              label: 'Development Focus',
            },
          ].map((stat) => (

            <div
              key={stat.label}
              className="flex items-center gap-4 rounded-2xl border border-white/10 bg-[#111111] p-5 transition-colors hover:border-orange-500/30"
            >

              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-orange-500/20 bg-orange-500/10">

                <stat.icon className="h-5 w-5 text-orange-400" />

              </div>

              <div>

                <p className="text-2xl font-black text-white">
                  {stat.value}
                </p>

                <p className="mt-1 text-xs text-zinc-500">
                  {stat.label}
                </p>

              </div>

            </div>

          ))}

        </div>

        <div className="mt-12 text-center">

          <p className="font-mono text-[10px] tracking-[0.25em] text-zinc-500">
            CONNECT. DEVELOP. DEPLOY.
          </p>

          <div className="mx-auto mt-5 h-px w-24 bg-gradient-to-r from-transparent via-orange-500 to-transparent" />

        </div>

      </div>

    </section>
  )
}
