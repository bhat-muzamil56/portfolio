
'use client'

import type { MouseEvent } from 'react'
import {
  Award,
  Briefcase,
  FolderKanban,
  GraduationCap,
  Cpu,
  Trophy,
  Zap,
  Sparkles,
  ArrowUpRight,
  Target,
  TrendingUp,
} from 'lucide-react'

const achievements = [
  {
    id: '01',
    icon: Award,
    title: 'Professional Certifications',
    description:
      '17 professional learning credentials across cybersecurity, artificial intelligence, cloud computing, Python, data analytics and industrial technology.',
    stat: '17',
    statLabel: 'Credentials',
    color: '#fb923c',
    href: '#certifications',
    action: 'Explore Credentials',
  },
  {
    id: '02',
    icon: Briefcase,
    title: 'Cybersecurity Internship',
    description:
      'Completed an internship at CODTECH IT Solutions covering ethical hacking and network security concepts.',
    stat: '01',
    statLabel: 'Internship',
    color: '#22d3ee',
    href: '#about',
    action: 'About My Experience',
  },
  {
    id: '03',
    icon: FolderKanban,
    title: 'Practical Projects',
    description:
      'Built EduCloud, a secure password manager project and TasteIn, a global food discovery platform.',
    stat: '03',
    statLabel: 'Projects',
    color: '#a78bfa',
    href: '#projects',
    action: 'Explore Projects',
  },
  {
    id: '04',
    icon: GraduationCap,
    title: 'Academic Journey',
    description:
      'Pursuing B.E. in Computer Science and Engineering at Nehru Institute of Engineering and Technology, Coimbatore.',
    stat: '2027',
    statLabel: 'Expected Graduation',
    color: '#60a5fa',
    href: '#education',
    action: 'Academic Journey',
  },
  {
    id: '05',
    icon: Zap,
    title: 'Multidisciplinary Engineering',
    description:
      'Completed a Diploma in Electrical Engineering with 70% before progressing into Computer Science and Engineering.',
    stat: '02',
    statLabel: 'Engineering Disciplines',
    color: '#facc15',
    href: '#education',
    action: 'Explore Education',
  },
  {
    id: '06',
    icon: Cpu,
    title: 'AI & Cybersecurity',
    description:
      'Continuously exploring ethical hacking, artificial intelligence, vulnerability assessment and secure software development.',
    stat: 'AI',
    statLabel: '& Cybersecurity',
    color: '#34d399',
    href: '#skills',
    action: 'Explore Skills',
  },
]

type Achievement = (typeof achievements)[number]

function AchievementCard({
  item,
}: {
  item: Achievement
}) {
  const Icon = item.icon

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

    card.style.setProperty('--mx', `${x}px`)
    card.style.setProperty('--my', `${y}px`)

    const rx = (0.5 - y / rect.height) * 6
    const ry = (x / rect.width - 0.5) * 6

    card.style.transform =
      `perspective(1000px) rotateX(${rx}deg) rotateY(${ry}deg)`
  }

  return (
    <article
      onMouseMove={handleMove}
      onMouseLeave={(event) => {
        event.currentTarget.style.transform =
          'perspective(1000px) rotateX(0deg) rotateY(0deg)'
      }}
      className="group relative flex h-full flex-col overflow-hidden rounded-3xl border bg-[#111111] p-6 transition-transform duration-200"
      style={{
        borderColor: `${item.color}25`,
      }}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          background: `radial-gradient(280px circle at var(--mx, 50%) var(--my, 50%), ${item.color}18, transparent 75%)`,
        }}
      />

      <div
        className="absolute inset-x-0 top-0 h-px"
        style={{
          background: `linear-gradient(90deg, transparent, ${item.color}80, transparent)`,
        }}
      />

      <div className="relative mb-6 flex items-center justify-between">

        <span
          className="font-mono text-[10px] tracking-[0.2em]"
          style={{ color: item.color }}
        >
          MILESTONE / {item.id}
        </span>

        <span
          className="h-2 w-2 rounded-full"
          style={{
            backgroundColor: item.color,
            boxShadow: `0 0 12px ${item.color}`,
          }}
        />

      </div>

      {/* Animated 3D-style achievement emblem */}

      <div
        className="relative mb-7 flex h-44 items-center justify-center overflow-hidden rounded-2xl"
        style={{
          background: `radial-gradient(ellipse at center, ${item.color}18, #090909 75%)`,
        }}
      >

        <div
          aria-hidden="true"
          className="absolute inset-0 opacity-30"
          style={{
            backgroundImage: `
              linear-gradient(${item.color}15 1px, transparent 1px),
              linear-gradient(90deg, ${item.color}15 1px, transparent 1px)
            `,
            backgroundSize: '22px 22px',
          }}
        />

        <div
          className="achievement-orbit absolute h-36 w-36 rounded-full border border-dashed"
          style={{
            borderColor: `${item.color}40`,
          }}
        >
          <div
            className="absolute left-1/2 top-0 h-2 w-2 rounded-full"
            style={{
              background: item.color,
              boxShadow: `0 0 15px ${item.color}`,
            }}
          />
        </div>

        <div
          className="absolute h-28 w-28 rounded-full border"
          style={{
            borderColor: `${item.color}20`,
          }}
        />

        <div
          className="achievement-float relative flex h-24 w-24 items-center justify-center rounded-3xl border"
          style={{
            color: item.color,
            borderColor: `${item.color}60`,
            background: `linear-gradient(145deg, ${item.color}30, #111111)`,
            boxShadow: `
              0 20px 35px #00000090,
              0 0 40px ${item.color}20,
              inset 0 1px 0 ${item.color}50
            `,
          }}
        >
          <Icon
            className="h-11 w-11"
            strokeWidth={1.5}
            style={{
              filter: `drop-shadow(0 0 10px ${item.color}70)`,
            }}
          />
        </div>

        <div
          className="absolute bottom-3 h-3 w-24 rounded-full blur-md"
          style={{
            backgroundColor: `${item.color}30`,
          }}
        />

      </div>

      {/* Achievement statistics */}

      <div className="relative mb-5">

        <p
          className="text-5xl font-black tracking-tight"
          style={{ color: item.color }}
        >
          {item.stat}
        </p>

        <p className="mt-2 font-mono text-[10px] uppercase tracking-widest text-zinc-500">
          {item.statLabel}
        </p>

      </div>

      <h3 className="relative text-xl font-bold text-white">
        {item.title}
      </h3>

      <p className="relative mb-6 mt-3 flex-1 text-sm leading-relaxed text-zinc-400">
        {item.description}
      </p>

      <a
        href={item.href}
        className="relative flex items-center justify-between rounded-xl border px-4 py-3 text-xs font-semibold transition-colors hover:bg-white/5"
        style={{
          color: item.color,
          borderColor: `${item.color}30`,
        }}
      >
        {item.action}
        <ArrowUpRight className="h-4 w-4" />
      </a>

    </article>
  )
}

export function Achievements() {
  return (
    <section
      id="achievements"
      className="relative isolate scroll-mt-32 overflow-hidden bg-[#090909] py-24 sm:py-32"
    >

      <style>{`
        @keyframes achievementOrbit {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }

        @keyframes achievementFloat {
          0%, 100% {
            transform: translateY(0) rotate(-4deg);
          }
          50% {
            transform: translateY(-10px) rotate(4deg);
          }
        }

        @keyframes achievementGlow {
          0%, 100% { opacity: 0.4; }
          50% { opacity: 0.9; }
        }

        .achievement-orbit {
          animation: achievementOrbit 18s linear infinite;
        }

        .achievement-float {
          animation: achievementFloat 5s ease-in-out infinite;
        }

        .achievement-glow {
          animation: achievementGlow 4s ease-in-out infinite;
        }

        @media (prefers-reduced-motion: reduce) {
          .achievement-orbit,
          .achievement-float,
          .achievement-glow {
            animation: none !important;
          }
        }
      `}</style>

      {/* Ambient lighting */}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-48 top-20 -z-10 h-[500px] w-[500px] rounded-full bg-orange-500/[0.05] blur-[150px]"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-48 bottom-20 -z-10 h-[500px] w-[500px] rounded-full bg-purple-500/[0.04] blur-[150px]"
      />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">

        {/* Section header */}

        <div className="mb-12">

          <div className="mb-5 flex items-center gap-3">

            <span className="h-px w-10 bg-orange-500" />

            <span className="font-mono text-xs tracking-[0.25em] text-orange-400">
              ACHIEVEMENTS & MILESTONES
            </span>

          </div>

          <h2 className="text-4xl font-black tracking-tight text-white sm:text-6xl">

            Progress Through

            <span className="block bg-gradient-to-r from-orange-300 via-orange-500 to-red-600 bg-clip-text text-transparent">
              Persistence.
            </span>

          </h2>

          <p className="mt-5 max-w-2xl text-sm leading-relaxed text-zinc-400 sm:text-base">
            Every milestone represents another step in
            my journey of learning, engineering,
            building and professional development.
          </p>

        </div>

        {/* Featured achievement dashboard */}

        <div className="relative mb-12 overflow-hidden rounded-3xl border border-orange-500/20 bg-gradient-to-br from-[#201309] via-[#111111] to-[#090909] p-6 sm:p-10">

          <div className="grid items-center gap-10 lg:grid-cols-2">

            <div>

              <div className="mb-5 flex items-center gap-2">

                <Trophy className="h-5 w-5 text-orange-400" />

                <span className="font-mono text-[10px] tracking-[0.2em] text-orange-400">
                  PERSONAL MILESTONES
                </span>

              </div>

              <h3 className="text-3xl font-black leading-tight text-white sm:text-4xl">
                Driven by Curiosity.
                <span className="block text-orange-400">
                  Defined by Growth.
                </span>
              </h3>

              <p className="mt-5 max-w-lg text-sm leading-relaxed text-zinc-400">
                From electrical engineering to modern
                computer science, my journey reflects
                continuous learning and a commitment
                to developing practical technical skills.
              </p>

              <div className="mt-8 grid grid-cols-2 gap-3">

                {[
                  { value: '17', label: 'Credentials' },
                  { value: '03', label: 'Projects' },
                  { value: '01', label: 'Internship' },
                  { value: '02', label: 'Engineering Fields' },
                ].map((stat) => (

                  <div
                    key={stat.label}
                    className="rounded-2xl border border-white/10 bg-black/20 p-4"
                  >

                    <p className="text-3xl font-black text-orange-400">
                      {stat.value}
                    </p>

                    <p className="mt-2 text-xs text-zinc-400">
                      {stat.label}
                    </p>

                  </div>

                ))}

              </div>

            </div>

            {/* Floating trophy visual */}

            <div className="relative flex min-h-[320px] items-center justify-center">

              <div
                aria-hidden="true"
                className="achievement-glow absolute h-56 w-56 rounded-full bg-orange-500/15 blur-[65px]"
              />

              <div className="achievement-orbit absolute h-64 w-64 rounded-full border border-dashed border-orange-500/30">

                <span className="absolute left-1/2 top-0 h-2 w-2 rounded-full bg-orange-400 shadow-[0_0_15px_#fb923c]" />

              </div>

              <div className="absolute h-52 w-52 rounded-full border border-orange-500/15" />

              <div className="absolute h-40 w-40 rounded-full border border-orange-500/10" />

              <div className="achievement-float relative flex h-36 w-36 items-center justify-center rounded-[36px] border border-orange-400/40 bg-gradient-to-br from-[#593114] to-[#15100c] shadow-[0_20px_60px_#00000090,0_0_50px_#f9731620]">

                <Trophy
                  className="h-20 w-20 text-orange-300"
                  strokeWidth={1.3}
                  style={{
                    filter: 'drop-shadow(0 0 15px #fb923c70)',
                  }}
                />

              </div>

              <Sparkles className="absolute right-[15%] top-[15%] h-6 w-6 text-orange-300" />

              <Sparkles className="absolute bottom-[20%] left-[15%] h-4 w-4 text-orange-500" />

              <div className="absolute bottom-8 h-5 w-36 rounded-full bg-orange-500/20 blur-xl" />

              <p className="absolute bottom-0 font-mono text-[10px] tracking-[0.25em] text-orange-400/60">
                CONTINUOUS GROWTH
              </p>

            </div>

          </div>

        </div>

        {/* Achievement gallery */}

        <div className="mb-6 flex items-center justify-between gap-4">

          <h3 className="text-2xl font-bold text-white">
            Key Milestones
          </h3>

          <span className="rounded-full border border-orange-500/20 bg-orange-500/5 px-4 py-2 font-mono text-[10px] text-orange-400">
            06 MILESTONES
          </span>

        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">

          {achievements.map((item) => (
            <AchievementCard
              key={item.id}
              item={item}
            />
          ))}

        </div>

        {/* Future goals */}

        <div className="mt-14 rounded-3xl border border-white/10 bg-[#111111] p-6 sm:p-9">

          <div className="mb-8 flex items-center gap-3">

            <Target className="h-6 w-6 text-orange-400" />

            <h3 className="text-xl font-bold text-white">
              What's Next?
            </h3>

          </div>

          <div className="grid gap-4 md:grid-cols-3">

            {[
              {
                icon: GraduationCap,
                title: 'Complete My Degree',
                description:
                  'Complete my B.E. in Computer Science and Engineering.',
              },
              {
                icon: Cpu,
                title: 'Build Better Solutions',
                description:
                  'Develop more practical applications using AI, cloud computing and secure technologies.',
              },
              {
                icon: TrendingUp,
                title: 'Professional Growth',
                description:
                  'Continue improving my technical skills and pursue opportunities in the technology industry.',
              },
            ].map((goal) => (

              <div
                key={goal.title}
                className="rounded-2xl border border-white/10 bg-[#090909] p-5 transition-colors hover:border-orange-500/30"
              >

                <goal.icon className="mb-4 h-6 w-6 text-orange-400" />

                <h4 className="font-bold text-white">
                  {goal.title}
                </h4>

                <p className="mt-3 text-sm leading-relaxed text-zinc-400">
                  {goal.description}
                </p>

              </div>

            ))}

          </div>

        </div>

        <div className="mt-12 text-center">

          <p className="font-mono text-[10px] tracking-[0.25em] text-zinc-500">
            LEARN. BUILD. ACHIEVE. REPEAT.
          </p>

          <div className="mx-auto mt-5 h-px w-24 bg-gradient-to-r from-transparent via-orange-500 to-transparent" />

        </div>

      </div>

    </section>
  )
}
