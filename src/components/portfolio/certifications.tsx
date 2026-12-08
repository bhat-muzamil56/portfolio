
'use client'

import { useState } from 'react'
import type { MouseEvent } from 'react'
import {
  Award,
  ShieldCheck,
  BrainCircuit,
  ChartNoAxesCombined,
  Code2,
  Cloud,
  Factory,
  Building2,
  CalendarDays,
  Search,
  ArrowUpRight,
  ChevronDown,
  Sparkles,
  X,
  FileBadge,
  Eye,
} from 'lucide-react'

const domains = {
  Cybersecurity: {
    icon: ShieldCheck,
    color: '#fb923c',
  },
  'Artificial Intelligence': {
    icon: BrainCircuit,
    color: '#a78bfa',
  },
  'Data Analytics': {
    icon: ChartNoAxesCombined,
    color: '#38bdf8',
  },
  'Python & Automation': {
    icon: Code2,
    color: '#4ade80',
  },
  'Cloud Computing': {
    icon: Cloud,
    color: '#60a5fa',
  },
  'Industrial Technology': {
    icon: Factory,
    color: '#2dd4bf',
  },
}

type Domain = keyof typeof domains

type Certification = {
  id: string
  name: string
  issuer: string
  date: string
  category: Domain
  platform?: string
  image?: string
  certificateUrl?: string
}

const certifications: Certification[] = [
  {
    id: '01',
    image: '/certificates/01.jpg',
    name: 'Configuration Management and the Cloud',
    issuer: 'Google',
    date: 'November 5, 2025',
    category: 'Cloud Computing',
    platform: 'Coursera',
  },
  {
    id: '02',
    image: '/certificates/02.jpg',
    name: 'Introduction to Artificial Intelligence (AI)',
    issuer: 'IBM',
    date: 'November 4, 2025',
    category: 'Artificial Intelligence',
    platform: 'Coursera',
  },
  {
    id: '03',
    image: '/certificates/03.jpg',
    name: 'Automating Real-World Tasks with Python',
    issuer: 'Google',
    date: 'November 5, 2025',
    category: 'Python & Automation',
    platform: 'Coursera',
  },
  {
    id: '04',
    name: 'Cybersecurity for Everyone',
    issuer: 'University of Maryland',
    date: '2024',
    category: 'Cybersecurity',
  },
  {
    id: '05',
    image: '/certificates/05.jpg',
    name: 'Manufacturing Execution System Operator',
    issuer: 'TATA Technologies / CIIT',
    date: 'March 30, 2023',
    category: 'Industrial Technology',
    platform: 'Government Polytechnic College, Baramulla',
  },
  {
    id: '06',
    image: '/certificates/06.jpg',
    name: 'Power BI Fundamentals',
    issuer: 'Corporate Finance Institute',
    date: 'November 4, 2025',
    category: 'Data Analytics',
    platform: 'Coursera',
  },
  {
    id: '07',
    image: '/certificates/07.jpg',
    name: 'Foundations: Data, Data, Everywhere',
    issuer: 'Google',
    date: 'October 31, 2025',
    category: 'Data Analytics',
    platform: 'Coursera',
  },
  {
    id: '08',
    image: '/certificates/08.jpg',
    name: 'Create Your First Python Program From UST',
    issuer: 'Coursera Project Network (UST)',
    date: 'November 4, 2025',
    category: 'Python & Automation',
    platform: 'Coursera',
  },
  {
    id: '09',
    image: '/certificates/09.jpg',
    name: 'Speed Up Data Analysis and Presentation Building',
    issuer: 'Google',
    date: 'November 4, 2025',
    category: 'Data Analytics',
    platform: 'Coursera',
  },
  {
    id: '10',
    image: '/certificates/10.jpg',
    name: 'From Excel to Power BI',
    issuer: 'Knowledge Accelerators',
    date: 'November 5, 2025',
    category: 'Data Analytics',
    platform: 'Coursera',
  },
  {
    id: '11',
    image: '/certificates/11.jpg',
    name: 'Start Writing Prompts like a Pro',
    issuer: 'Google',
    date: 'November 5, 2025',
    category: 'Artificial Intelligence',
    platform: 'Coursera',
  },
  {
    id: '12',
    image: '/certificates/12.jpg',
    name: 'ChatGPT, Midjourney, Gemini, DeepSeek: Marketing Tools',
    issuer: 'SkillsBooster Academy',
    date: 'November 5, 2025',
    category: 'Artificial Intelligence',
    platform: 'Coursera',
  },
  {
    id: '13',
    name: 'AI for Entrepreneurship',
    issuer: 'Intel',
    date: '2024',
    category: 'Artificial Intelligence',
  },
  {
    id: '14',
    name: 'AI for All',
    issuer: 'Intel',
    date: '2024',
    category: 'Artificial Intelligence',
  },
  {
    id: '15',
    name: 'Cyber Simulation',
    issuer: 'Deloitte',
    date: '2024',
    category: 'Cybersecurity',
  },
  {
    id: '16',
    name: 'Cybersecurity Analyst',
    issuer: 'TATA',
    date: '2024',
    category: 'Cybersecurity',
  },
  {
    id: '17',
    name: 'Ethical Hacking Principles',
    issuer: 'CODTECH IT Solutions',
    date: '2024',
    category: 'Cybersecurity',
  },
]

const categories = [
  'All',
  ...Object.keys(domains),
] as ('All' | Domain)[]

function CredentialVisual({
  cert,
}: {
  cert: Certification
}) {
  const { icon: Icon, color } = domains[cert.category]

  return (
    <div
      className="relative flex h-52 items-center justify-center overflow-hidden rounded-2xl"
      style={{
        background: `radial-gradient(ellipse at center, ${color}20, #090909 80%)`,
      }}
    >
      <div
        className="absolute inset-0 opacity-30"
        style={{
          backgroundImage: `
            linear-gradient(${color}15 1px, transparent 1px),
            linear-gradient(90deg, ${color}15 1px, transparent 1px)
          `,
          backgroundSize: '22px 22px',
        }}
      />

      <div
        className="credential-orbit absolute h-40 w-40 rounded-full border border-dashed"
        style={{ borderColor: `${color}50` }}
      >
        <span
          className="absolute left-1/2 top-0 h-2 w-2 rounded-full"
          style={{
            background: color,
            boxShadow: `0 0 15px ${color}`,
          }}
        />
      </div>

      <div
        className="credential-orbit-reverse absolute h-32 w-32 rounded-full border"
        style={{ borderColor: `${color}25` }}
      />

      <div
        className="credential-float relative flex h-24 w-24 items-center justify-center rounded-3xl border"
        style={{
          color,
          borderColor: `${color}70`,
          background: `linear-gradient(145deg, ${color}30, #111111)`,
          boxShadow: `
            0 20px 35px #00000090,
            0 0 40px ${color}20,
            inset 0 1px 0 ${color}60
          `,
        }}
      >
        <Icon
          className="h-12 w-12"
          strokeWidth={1.5}
          style={{
            filter: `drop-shadow(0 0 10px ${color}70)`,
          }}
        />

        <div
          className="absolute -bottom-2 -right-2 flex h-8 w-8 items-center justify-center rounded-full border bg-[#111111]"
          style={{ borderColor: `${color}60` }}
        >
          <Award className="h-4 w-4" />
        </div>
      </div>

      <span
        className="absolute left-4 top-4 font-mono text-[9px] tracking-widest"
        style={{ color }}
      >
        CREDENTIAL / {cert.id}
      </span>

      <span className="absolute right-4 top-4 font-mono text-[10px] text-zinc-500">
        {cert.date.slice(-4)}
      </span>

      <span
        className="absolute bottom-4 px-4 text-center font-mono text-[10px] font-bold uppercase tracking-widest"
        style={{ color }}
      >
        {cert.issuer}
      </span>
    </div>
  )
}

function CredentialCard({
  cert,
  onOpen,
}: {
  cert: Certification
  onOpen: () => void
}) {
  const { color } = domains[cert.category]

  function handleMove(event: MouseEvent<HTMLElement>) {
    if (
      window.matchMedia(
        '(prefers-reduced-motion: reduce)'
      ).matches
    ) return

    const card = event.currentTarget
    const rect = card.getBoundingClientRect()
    const x = event.clientX - rect.left
    const y = event.clientY - rect.top

    const rotateX = (0.5 - y / rect.height) * 7
    const rotateY = (x / rect.width - 0.5) * 7

    card.style.transform =
      `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`

    card.style.setProperty('--mx', `${x}px`)
    card.style.setProperty('--my', `${y}px`)
  }

  return (
    <article
      onMouseMove={handleMove}
      onMouseLeave={(event) => {
        event.currentTarget.style.transform =
          'perspective(1000px) rotateX(0deg) rotateY(0deg)'
      }}
      className="group relative flex h-full flex-col overflow-hidden rounded-3xl border bg-[#111111] p-3 transition-transform duration-200"
      style={{ borderColor: `${color}25` }}
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity group-hover:opacity-100"
        style={{
          background: `radial-gradient(280px circle at var(--mx, 50%) var(--my, 50%), ${color}18, transparent 75%)`,
        }}
      />

      <CredentialVisual cert={cert} />

      <div className="relative flex flex-1 flex-col p-4">
        <span
          className="mb-4 w-fit rounded-full border px-3 py-1.5 text-[10px] font-medium"
          style={{
            color,
            borderColor: `${color}30`,
            background: `${color}10`,
          }}
        >
          {cert.category}
        </span>

        <h3 className="text-lg font-bold leading-snug text-white">
          {cert.name}
        </h3>

        <div className="mt-4 flex items-center gap-2">
          <Building2 className="h-4 w-4 shrink-0 text-zinc-500" />

          <span
            className="text-sm font-medium"
            style={{ color }}
          >
            {cert.issuer}
          </span>
        </div>

        <div className="mt-3 flex items-center gap-2 text-xs text-zinc-400">
          <CalendarDays className="h-4 w-4" />
          {cert.date}
        </div>

        {cert.platform && (
          <p className="mt-3 text-xs text-zinc-500">
            {cert.platform}
          </p>
        )}

        <div className="flex-1" />

        <button
          type="button"
          onClick={onOpen}
          className="mt-6 flex w-full items-center justify-between rounded-xl border px-4 py-3 text-xs font-semibold transition-colors hover:bg-white/5"
          style={{
            color,
            borderColor: `${color}35`,
          }}
        >
          <span className="flex items-center gap-2">
            <Eye className="h-4 w-4" />
            View Credential
          </span>

          <ArrowUpRight className="h-4 w-4" />
        </button>
      </div>
    </article>
  )
}

export function Certifications() {
  const [category, setCategory] =
    useState<'All' | Domain>('All')

  const [search, setSearch] = useState('')
  const [visibleCount, setVisibleCount] = useState(6)

  const [selected, setSelected] =
    useState<Certification | null>(null)

  const filtered = certifications.filter((cert) => {
    const matchesCategory =
      category === 'All' || cert.category === category

    const query = search.trim().toLowerCase()

    const matchesSearch =
      `${cert.name} ${cert.issuer} ${cert.category} ${cert.platform || ''}`
        .toLowerCase()
        .includes(query)

    return matchesCategory && matchesSearch
  })

  const visible = filtered.slice(0, visibleCount)

  return (
    <section
      id="certifications"
      className="relative scroll-mt-32 bg-[#090909] py-24 sm:py-32"
    >
      <style>{`
        @keyframes credentialOrbit {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }

        @keyframes credentialFloat {
          0%, 100% {
            transform: translateY(0) rotate(-4deg);
          }
          50% {
            transform: translateY(-10px) rotate(4deg);
          }
        }

        @keyframes credentialReveal {
          from {
            opacity: 0;
            transform: translateY(12px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .credential-orbit {
          animation: credentialOrbit 18s linear infinite;
        }

        .credential-orbit-reverse {
          animation: credentialOrbit 25s linear infinite reverse;
        }

        .credential-float {
          animation: credentialFloat 5s ease-in-out infinite;
        }

        .credential-reveal {
          animation: credentialReveal .4s ease-out both;
        }

        @media (prefers-reduced-motion: reduce) {
          .credential-orbit,
          .credential-orbit-reverse,
          .credential-float,
          .credential-reveal {
            animation: none !important;
          }
        }
      `}</style>

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">

        {/* SECTION HEADER */}

        <div className="mb-12">
          <div className="mb-5 flex items-center gap-3">
            <span className="h-px w-10 bg-orange-500" />

            <span className="font-mono text-xs tracking-[0.25em] text-orange-400">
              PROFESSIONAL DEVELOPMENT
            </span>
          </div>

          <h2 className="text-4xl font-black tracking-tight text-white sm:text-6xl">
            Learning Beyond

            <span className="block bg-gradient-to-r from-orange-300 via-orange-500 to-red-600 bg-clip-text text-transparent">
              the Classroom.
            </span>
          </h2>

          <p className="mt-5 max-w-2xl text-sm leading-relaxed text-zinc-400 sm:text-base">
            A collection of professional learning credentials
            spanning cybersecurity, artificial intelligence,
            cloud computing, data analytics, Python automation
            and industrial technology.
          </p>
        </div>

        {/* STATISTICS */}

        <div className="mb-10 grid grid-cols-1 gap-4 sm:grid-cols-3">
          {[
            {
              value: certifications.length,
              label: 'Professional Credentials',
              icon: Award,
            },
            {
              value: Object.keys(domains).length,
              label: 'Technical Domains',
              icon: BrainCircuit,
            },
            {
              value: certifications.filter(
                (cert) => cert.platform === 'Coursera'
              ).length,
              label: 'Coursera Credentials',
              icon: Building2,
            },
          ].map((stat) => (
            <div
              key={stat.label}
              className="flex items-center gap-4 rounded-2xl border border-white/10 bg-[#111111] p-5 hover:border-orange-500/30"
            >
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-orange-500/20 bg-orange-500/10">
                <stat.icon className="h-6 w-6 text-orange-400" />
              </div>

              <div>
                <p className="text-3xl font-black text-white">
                  {String(stat.value).padStart(2, '0')}
                </p>

                <p className="mt-1 text-xs text-zinc-400">
                  {stat.label}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* DOMAIN OVERVIEW */}

        <div className="mb-10 grid grid-cols-2 gap-3 md:grid-cols-3 xl:grid-cols-6">
          {(Object.keys(domains) as Domain[]).map((domain) => {
            const { icon: Icon, color } = domains[domain]

            const count = certifications.filter(
              (cert) => cert.category === domain
            ).length

            return (
              <button
                key={domain}
                type="button"
                aria-pressed={category === domain}
                onClick={() => {
                  setCategory(domain)
                  setVisibleCount(6)
                }}
                className="rounded-2xl border bg-[#111111] p-4 text-left transition-transform hover:-translate-y-1"
                style={{
                  borderColor:
                    category === domain
                      ? color
                      : `${color}25`,
                }}
              >
                <Icon
                  className="mb-4 h-6 w-6"
                  style={{ color }}
                />

                <p
                  className="text-2xl font-black"
                  style={{ color }}
                >
                  {String(count).padStart(2, '0')}
                </p>

                <p className="mt-2 text-xs text-zinc-400">
                  {domain}
                </p>
              </button>
            )
          })}
        </div>

        {/* SEARCH */}

        <div className="relative mb-6">
          <Search className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-zinc-500" />

          <input
            type="search"
            aria-label="Search certificates"
            value={search}
            onChange={(event) => {
              setSearch(event.target.value)
              setVisibleCount(6)
            }}
            placeholder="Search by certificate, issuer or technology..."
            className="w-full rounded-2xl border border-white/10 bg-[#111111] py-4 pl-12 pr-5 text-sm text-white outline-none placeholder:text-zinc-600 focus:border-orange-500/50"
          />
        </div>

        {/* CATEGORY FILTERS */}

        <div className="mb-8 flex flex-wrap gap-2">
          {categories.map((item) => (
            <button
              key={item}
              type="button"
              aria-pressed={category === item}
              onClick={() => {
                setCategory(item)
                setVisibleCount(6)
              }}
              className={`rounded-full border px-4 py-2.5 text-xs font-medium transition-colors ${
                category === item
                  ? 'border-orange-500/50 bg-orange-500/10 text-orange-400'
                  : 'border-white/10 bg-[#111111] text-zinc-400 hover:border-orange-500/30'
              }`}
            >
              {item}
            </button>
          ))}
        </div>

        <div className="mb-5 flex items-center justify-between">
          <p className="font-mono text-[10px] tracking-widest text-zinc-500">
            SHOWING {visible.length} OF {filtered.length} CREDENTIALS
          </p>

          <span className="text-xs text-zinc-500">
            2023 - 2025
          </span>
        </div>

        {/* CERTIFICATE GALLERY */}

        <div
          key={`${category}-${search}`}
          className="credential-reveal grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          {visible.map((cert) => (
            <CredentialCard
              key={cert.id}
              cert={cert}
              onOpen={() => setSelected(cert)}
            />
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="rounded-3xl border border-white/10 bg-[#111111] py-16 text-center">
            <Search className="mx-auto mb-4 h-8 w-8 text-zinc-600" />

            <p className="text-sm text-zinc-400">
              No matching credentials found.
            </p>

            <button
              type="button"
              onClick={() => {
                setSearch('')
                setCategory('All')
                setVisibleCount(6)
              }}
              className="mt-4 text-sm text-orange-400"
            >
              Reset filters
            </button>
          </div>
        )}

        {/* LOAD MORE */}

        {filtered.length > visibleCount && (
          <div className="mt-10 flex justify-center">
            <button
              type="button"
              onClick={() => setVisibleCount((count) => count + 6)}
              className="flex items-center gap-3 rounded-full border border-orange-500/30 bg-orange-500/10 px-7 py-3.5 text-sm font-semibold text-orange-400 transition-colors hover:bg-orange-500/20"
            >
              Load More Credentials
              <ChevronDown className="h-4 w-4" />
            </button>
          </div>
        )}

        {visibleCount > 6 && filtered.length > 6 && (
          <div className="mt-5 text-center">
            <button
              type="button"
              onClick={() => setVisibleCount(6)}
              className="text-xs text-zinc-500 hover:text-orange-400"
            >
              Show fewer credentials
            </button>
          </div>
        )}

        {/* CONTINUOUS LEARNING */}

        <div className="mt-14 flex flex-col gap-5 rounded-3xl border border-orange-500/15 bg-gradient-to-r from-[#1c120b] to-[#111111] p-7 sm:flex-row sm:items-center">
          <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-orange-500/20 bg-orange-500/10">
            <Sparkles className="h-7 w-7 text-orange-400" />
          </div>

          <div>
            <h3 className="text-xl font-bold text-white">
              Always Learning. Always Evolving.
            </h3>

            <p className="mt-2 max-w-3xl text-sm leading-relaxed text-zinc-400">
              From electrical engineering to computer science,
              my learning journey connects industrial technology
              with modern software, cybersecurity, cloud
              computing and artificial intelligence.
            </p>
          </div>
        </div>
      </div>

      {/* CREDENTIAL DETAILS MODAL */}

      {selected && (
        <div
          className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/85 p-4 backdrop-blur-md"
          onClick={() => setSelected(null)}
          onKeyDown={(event) => {
            if (event.key === 'Escape') setSelected(null)
          }}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="credential-title"
            onClick={(event) => event.stopPropagation()}
            className="credential-reveal relative max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-3xl border border-white/10 bg-[#111111] p-6"
          >
            <button
              type="button"
              autoFocus
              aria-label="Close credential"
              onClick={() => setSelected(null)}
              className="absolute right-4 top-4 z-20 rounded-full border border-white/10 bg-black/80 p-2 text-white hover:bg-zinc-800"
            >
              <X className="h-5 w-5" />
            </button>

            {selected.image ? (
              <img
                src={selected.image}
                alt={selected.name}
                className="w-full rounded-2xl object-contain"
              />
            ) : (
              <CredentialVisual cert={selected} />
            )}

            <p
              className="mb-3 mt-6 font-mono text-[10px] tracking-widest"
              style={{
                color: domains[selected.category].color,
              }}
            >
              CREDENTIAL DETAILS
            </p>

            <h3
              id="credential-title"
              className="text-2xl font-black text-white"
            >
              {selected.name}
            </h3>

            <p
              className="mt-3 text-sm font-medium"
              style={{
                color: domains[selected.category].color,
              }}
            >
              {selected.issuer}
            </p>

            <div className="mt-6 space-y-4 rounded-2xl border border-white/10 bg-black/20 p-5">
              <div className="flex justify-between gap-4 text-sm">
                <span className="text-zinc-500">Issued</span>
                <span className="text-right text-white">
                  {selected.date}
                </span>
              </div>

              <div className="flex justify-between gap-4 text-sm">
                <span className="text-zinc-500">Domain</span>
                <span className="text-right text-white">
                  {selected.category}
                </span>
              </div>

              {selected.platform && (
                <div className="flex justify-between gap-4 text-sm">
                  <span className="text-zinc-500">Platform</span>
                  <span className="text-right text-white">
                    {selected.platform}
                  </span>
                </div>
              )}
            </div>

            {selected.certificateUrl ? (
              <a
                href={selected.certificateUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 flex items-center justify-center gap-2 rounded-xl bg-orange-500 px-5 py-3 text-sm font-semibold text-black hover:bg-orange-400"
              >
                View Original Certificate
                <ArrowUpRight className="h-4 w-4" />
              </a>
            ) : (
              <div className="mt-6 flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.03] p-4">
                <FileBadge className="h-5 w-5 shrink-0 text-zinc-500" />

                <p className="text-xs leading-relaxed text-zinc-400">
                  Original certificate preview and verification
                  link will be added later.
                </p>
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  )
}

