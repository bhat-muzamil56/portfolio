'use client'

import { useState } from 'react'
import type { MouseEvent } from 'react'
import {
  Code2,
  Globe,
  Cloud,
  ShieldCheck,
  BrainCircuit,
  Terminal,
  Database,
  Layers,
  Cpu,
  GitBranch,
  ArrowUpRight,
  Sparkles,
  Boxes,
  Server,
  Lock,
  Network,
  Braces,
  Binary,
} from 'lucide-react'

const categories = [
  {
    id: 'programming',
    number: '01',
    title: 'Programming',
    icon: Code2,
    description:
      'Building reliable applications with modern programming languages and backend frameworks.',
    color: '#fb923c',
    skills: [
      { name: 'Python', icon: Terminal },
      { name: 'JavaScript', icon: Braces },
      { name: 'TypeScript', icon: Code2 },
      { name: 'SQL', icon: Database },
      { name: 'Flask', icon: Server },
    ],
  },
  {
    id: 'web',
    number: '02',
    title: 'Web Development',
    icon: Globe,
    description:
      'Creating responsive, accessible and interactive digital experiences.',
    color: '#22d3ee',
    skills: [
      { name: 'HTML', icon: Code2 },
      { name: 'CSS', icon: Layers },
      { name: 'Next.js', icon: Boxes },
      { name: 'React', icon: Cpu },
      { name: 'Tailwind CSS', icon: Layers },
    ],
  },
  {
    id: 'cloud',
    number: '03',
    title: 'Cloud & Database',
    icon: Cloud,
    description:
      'Developing cloud-powered applications with managed databases and deployment services.',
    color: '#a78bfa',
    skills: [
      { name: 'Cloud Computing', icon: Cloud },
      { name: 'PostgreSQL', icon: Database },
      { name: 'Prisma', icon: Database },
      { name: 'Supabase', icon: Server },
      { name: 'Vercel', icon: Cloud },
    ],
  },
  {
    id: 'security',
    number: '04',
    title: 'Cybersecurity',
    icon: ShieldCheck,
    description:
      'Exploring network security, ethical hacking and vulnerability assessment.',
    color: '#f87171',
    skills: [
      { name: 'Linux', icon: Terminal },
      { name: 'Kali Linux', icon: ShieldCheck },
      { name: 'Nmap', icon: Network },
      { name: 'Wireshark', icon: Network },
      { name: 'Vulnerability Assessment', icon: Lock },
    ],
  },
  {
    id: 'ai',
    number: '05',
    title: 'Artificial Intelligence',
    icon: BrainCircuit,
    description:
      'Exploring intelligent applications through generative AI and API integration.',
    color: '#34d399',
    skills: [
      { name: 'AI APIs', icon: Binary },
      { name: 'Generative AI', icon: BrainCircuit },
      { name: 'AI Integration', icon: Cpu },
    ],
  },
  {
    id: 'tools',
    number: '06',
    title: 'Development Tools',
    icon: Terminal,
    description:
      'Using modern development tools for version control, testing and deployment.',
    color: '#60a5fa',
    skills: [
      { name: 'Git', icon: GitBranch },
      { name: 'GitHub', icon: GitBranch },
      { name: 'VS Code', icon: Code2 },
      { name: 'PowerShell', icon: Terminal },
    ],
  },
]

const filters = [
  { id: 'all', label: 'All Skills' },
  { id: 'programming', label: 'Programming' },
  { id: 'web', label: 'Web' },
  { id: 'cloud', label: 'Cloud' },
  { id: 'security', label: 'Security' },
  { id: 'ai', label: 'AI' },
  { id: 'tools', label: 'Tools' },
]

function SkillCard({
  category,
}: {
  category: (typeof categories)[number]
}) {
  const Icon = category.icon

  function handleMouseMove(
    event: MouseEvent<HTMLElement>
  ) {
    const rect =
      event.currentTarget.getBoundingClientRect()

    event.currentTarget.style.setProperty(
      '--mouse-x',
      `${event.clientX - rect.left}px`
    )

    event.currentTarget.style.setProperty(
      '--mouse-y',
      `${event.clientY - rect.top}px`
    )
  }

  return (
    <article
      onMouseMove={handleMouseMove}
      className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-white/10 bg-[#111111] p-6 transition-all duration-300 hover:border-orange-500/40 motion-safe:hover:-translate-y-1 sm:p-7"
    >
      {/* Interactive spotlight */}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        style={{
          background:
            'radial-gradient(350px circle at var(--mouse-x, 50%) var(--mouse-y, 50%), rgba(249,115,22,0.10), transparent 75%)',
        }}
      />

      {/* Card content */}

      <div className="relative flex h-full flex-col">

        <div className="mb-6 flex items-start justify-between">

          <div
            className="flex h-14 w-14 items-center justify-center rounded-2xl border transition-transform duration-300 motion-safe:group-hover:scale-110"
            style={{
              color: category.color,
              backgroundColor: `${category.color}12`,
              borderColor: `${category.color}30`,
            }}
          >
            <Icon className="h-7 w-7" />
          </div>

          <span className="font-mono text-xs tracking-widest text-zinc-500">
            / {category.number}
          </span>

        </div>

        <h3 className="mb-3 text-xl font-bold tracking-tight text-white">
          {category.title}
        </h3>

        <p className="mb-6 text-sm leading-relaxed text-zinc-400">
          {category.description}
        </p>

        {/* Technology tags */}

        <div className="mt-auto flex flex-wrap gap-2">

          {category.skills.map((skill) => {
            const SkillIcon = skill.icon

            return (
              <span
                key={skill.name}
                className="inline-flex items-center gap-2 rounded-lg border border-white/10 bg-white/[0.03] px-3 py-2 text-xs text-zinc-300 transition-all duration-300 hover:border-orange-500/40 hover:bg-orange-500/10 hover:text-orange-300"
              >
                <SkillIcon className="h-3.5 w-3.5" />

                {skill.name}
              </span>
            )
          })}

        </div>

        <div className="mt-7 flex items-center justify-between border-t border-white/10 pt-4">

          <span className="font-mono text-[10px] uppercase tracking-widest text-zinc-500">
            {category.skills.length} technologies
          </span>

          <ArrowUpRight
            aria-hidden="true"
            className="h-4 w-4 text-zinc-600 transition-colors group-hover:text-orange-400"
          />

        </div>

      </div>
    </article>
  )
}

export function Skills() {
  const [activeFilter, setActiveFilter] =
    useState('all')

  const visibleCategories =
    activeFilter === 'all'
      ? categories
      : categories.filter(
          (category) =>
            category.id === activeFilter
        )

  const totalSkills = categories.reduce(
    (total, category) =>
      total + category.skills.length,
    0
  )

  return (
    <section
      id="skills"
      className="relative scroll-mt-28 overflow-hidden bg-[#090909] py-24 sm:py-32"
    >

      {/* Background lighting */}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 top-20 h-[500px] w-[500px] rounded-full bg-orange-500/[0.05] blur-[150px]"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-40 bottom-0 h-[400px] w-[400px] rounded-full bg-purple-500/[0.04] blur-[150px]"
      />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">

        {/* Section heading */}

        <div className="mb-12">

          <div className="mb-5 flex items-center gap-3">

            <span className="h-px w-10 bg-orange-500" />

            <span className="font-mono text-xs tracking-[0.3em] text-orange-400">
              TECHNICAL EXPERTISE
            </span>

          </div>

          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">

            <div>

              <h2 className="text-4xl font-black tracking-tight text-white sm:text-6xl">
                Tools of the

                <span className="block bg-gradient-to-r from-orange-300 via-orange-500 to-red-600 bg-clip-text text-transparent">
                  Trade.
                </span>

              </h2>

              <p className="mt-5 max-w-xl text-sm leading-relaxed text-zinc-400 sm:text-base">
                A growing collection of technologies,
                frameworks and tools that I use to
                build, secure and deploy digital
                experiences.
              </p>

            </div>

            <div className="flex w-fit items-center gap-4 rounded-2xl border border-orange-500/20 bg-orange-500/[0.05] px-6 py-4">

              <Sparkles className="h-7 w-7 text-orange-400" />

              <div>

                <p className="text-3xl font-black text-orange-400">
                  {totalSkills}
                </p>

                <p className="text-xs text-zinc-400">
                  Technologies &amp; Tools
                </p>

              </div>

            </div>

          </div>

        </div>

        {/* Interactive filters */}

        <div
          role="group"
          aria-label="Filter technical skills"
          className="mb-10 flex flex-wrap gap-2"
        >

          {filters.map((filter) => (

            <button
              key={filter.id}
              type="button"
              aria-pressed={
                activeFilter === filter.id
              }
              onClick={() =>
                setActiveFilter(filter.id)
              }
              className={`rounded-full border px-5 py-2.5 text-xs font-medium transition-all duration-300 focus-visible:outline-2 focus-visible:outline-orange-400 ${
                activeFilter === filter.id
                  ? 'border-orange-500 bg-orange-500 text-black shadow-lg shadow-orange-500/10'
                  : 'border-white/10 bg-[#111111] text-zinc-400 hover:border-orange-500/40 hover:text-orange-400'
              }`}
            >

              {filter.label}

            </button>

          ))}

        </div>

        {/* Skills grid */}

        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">

          {visibleCategories.map((category) => (

            <SkillCard
              key={category.id}
              category={category}
            />

          ))}

        </div>

        {/* Bottom banner */}

        <div className="mt-8 overflow-hidden rounded-3xl border border-orange-500/15 bg-gradient-to-r from-[#1c120b] via-[#111111] to-[#111111] p-6 sm:p-8">

          <div className="flex flex-col gap-5 sm:flex-row sm:items-center">

            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-orange-500/20 bg-orange-500/10">

              <Terminal className="h-7 w-7 text-orange-400" />

            </div>

            <div className="flex-1">

              <h3 className="text-lg font-bold text-white">
                Always Learning. Always Building.
              </h3>

              <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                Continuously exploring new technologies
                and improving my skills through
                hands-on projects and practical
                experience.
              </p>

            </div>

            <a
              href="#projects"
              className="inline-flex w-fit items-center gap-2 rounded-full border border-orange-500/30 px-5 py-3 text-sm font-medium text-orange-400 transition-colors hover:bg-orange-500/10"
            >

              Explore My Work

              <ArrowUpRight className="h-4 w-4" />

            </a>

          </div>

        </div>

        <div className="mt-12 text-center">

          <p className="font-mono text-[10px] tracking-[0.25em] text-zinc-500">
            LEARN. BUILD. SECURE. REPEAT.
          </p>

          <div className="mx-auto mt-5 h-px w-24 bg-gradient-to-r from-transparent via-orange-500 to-transparent" />

        </div>

      </div>

    </section>
  )
}