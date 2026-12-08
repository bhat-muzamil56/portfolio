
'use client'

import { useState } from 'react'
import dynamic from 'next/dynamic'
import {
  GraduationCap,
  Zap,
  School,
  CalendarDays,
  MapPin,
  BookOpen,
  Code2,
  Database,
  Network,
  Cpu,
  Layers,
  Globe,
  ShieldCheck,
  BrainCircuit,
  ArrowUpRight,
  CheckCircle2,
  ChevronDown,
  Sparkles,
  Award,
  TrendingUp,
} from 'lucide-react'

const EducationScene = dynamic(
  () => import('./education-scenes'),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-[290px] w-full items-center justify-center rounded-2xl bg-white/[0.02]">
        <span className="text-xs tracking-widest text-zinc-500">
          LOADING 3D ENVIRONMENT...
        </span>
      </div>
    ),
  }
)

const educationEntries = [
  {
    id: 'btech',
    number: '03',
    icon: GraduationCap,
    color: '#fb923c',
    qualification: 'Bachelor of Engineering',
    branch: 'Computer Science & Engineering',
    institution: 'Nehru Institute of Engineering and Technology',
    board: 'Anna University',
    location: 'Coimbatore, Tamil Nadu, India',
    duration: '2023 - 2027 (Expected)',
    status: 'Currently Pursuing',
    percentage: null,
    sceneTitle: 'COMPUTER SCIENCE LAB',
    sceneDescription: 'Programming / Computing / Technology',
    description:
      'Developing a strong foundation in computer science, software engineering, cybersecurity, artificial intelligence and cloud computing.',
    tags: [
      'Software Engineering',
      'Cybersecurity',
      'Artificial Intelligence',
      'Cloud Computing',
      'Full-Stack Development',
    ],
  },
  {
    id: 'diploma',
    number: '02',
    icon: Zap,
    color: '#22d3ee',
    qualification: 'Diploma',
    branch: 'Electrical Engineering',
    institution: 'Kashmir Government Polytechnic',
    board: null,
    location: 'Kashmir, India',
    duration: '2020 - 2023',
    status: 'Completed',
    percentage: 70,
    sceneTitle: 'ELECTRICAL ENGINEERING LAB',
    sceneDescription: 'Electrical Systems / Machines / Energy',
    description:
      'Established an engineering foundation in electrical systems, technical problem-solving and analytical thinking before progressing into computer science.',
    tags: [
      'Electrical Engineering',
      'Engineering Fundamentals',
      'Technical Problem Solving',
    ],
  },
  {
    id: 'matriculation',
    number: '01',
    icon: School,
    color: '#a78bfa',
    qualification: 'Matriculation',
    branch: 'Secondary Education - Class 10',
    institution: 'Darul Uloom Islamia High School, Panzgam',
    board: 'JKBOSE',
    location: 'Panzgam, Pulwama, Kashmir',
    duration: '2019',
    status: 'Completed',
    percentage: 71,
    sceneTitle: 'SCHOOL DAYS',
    sceneDescription: 'Education / Foundation / Discovery',
    description:
      'Completed secondary school education under the Jammu and Kashmir Board of School Education, establishing the academic foundation for further engineering studies.',
    tags: [
      'Secondary Education',
      'Academic Foundation',
      'JKBOSE',
    ],
  },
] as const

const coursework = [
  {
    name: 'Data Structures & Algorithms',
    icon: Code2,
    color: '#fb923c',
    description: 'Problem-solving and algorithmic thinking.',
  },
  {
    name: 'Database Management Systems',
    icon: Database,
    color: '#a78bfa',
    description: 'Relational databases and data management.',
  },
  {
    name: 'Computer Networks',
    icon: Network,
    color: '#22d3ee',
    description: 'Network architecture and communication.',
  },
  {
    name: 'Operating Systems',
    icon: Cpu,
    color: '#60a5fa',
    description: 'System architecture and resource management.',
  },
  {
    name: 'Object-Oriented Programming',
    icon: Layers,
    color: '#34d399',
    description: 'Structured and reusable software design.',
  },
  {
    name: 'Web Development',
    icon: Globe,
    color: '#f472b6',
    description: 'Modern web technologies and applications.',
  },
]

const focusAreas = [
  {
    title: 'Cybersecurity',
    icon: ShieldCheck,
    color: '#f87171',
    description:
      'Exploring ethical hacking, network security and vulnerability assessment.',
  },
  {
    title: 'Artificial Intelligence',
    icon: BrainCircuit,
    color: '#a78bfa',
    description:
      'Exploring generative AI, intelligent applications and API integration.',
  },
  {
    title: 'Full-Stack Development',
    icon: Code2,
    color: '#fb923c',
    description:
      'Building practical software applications and cloud-powered platforms.',
  },
]

function PercentageRing({
  percentage,
  color,
}: {
  percentage: number
  color: string
}) {
  const radius = 42
  const circumference = 2 * Math.PI * radius

  return (
    <div className="relative flex h-24 w-24 shrink-0 items-center justify-center">

      <svg
        viewBox="0 0 100 100"
        className="absolute inset-0 h-full w-full -rotate-90"
        aria-hidden="true"
      >
        <circle
          cx="50"
          cy="50"
          r={radius}
          fill="none"
          stroke="#27272a"
          strokeWidth="5"
        />

        <circle
          cx="50"
          cy="50"
          r={radius}
          fill="none"
          stroke={color}
          strokeWidth="5"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={
            circumference * (1 - percentage / 100)
          }
          style={{
            filter: `drop-shadow(0 0 5px ${color}70)`,
          }}
        />
      </svg>

      <div className="relative text-center">

        <p
          className="text-2xl font-black"
          style={{ color }}
        >
          {percentage}%
        </p>

        <p className="mt-1 font-mono text-[8px] tracking-widest text-zinc-500">
          SCORE
        </p>

      </div>

    </div>
  )
}

export function Education() {
  const [expanded, setExpanded] = useState<string[]>([
    'btech',
  ])

  function toggleEntry(id: string) {
    setExpanded((previous) =>
      previous.includes(id)
        ? previous.filter((item) => item !== id)
        : [...previous, id]
    )
  }

  return (
    <section
      id="education"
      className="relative isolate scroll-mt-40 overflow-hidden bg-[#090909] py-24 sm:py-32"
    >

      <style>{`
        @keyframes eduPulse {
          0%, 100% { opacity: 0.35; }
          50% { opacity: 0.9; }
        }

        @keyframes eduFlow {
          from { background-position: 200% 0; }
          to { background-position: -200% 0; }
        }

        @keyframes eduReveal {
          from {
            opacity: 0;
            transform: translateY(-6px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .edu-pulse {
          animation: eduPulse 4s ease-in-out infinite;
        }

        .edu-flow {
          background-size: 200% 100%;
          animation: eduFlow 6s linear infinite;
        }

        .edu-reveal {
          animation: eduReveal 0.35s ease-out both;
        }

        @media (prefers-reduced-motion: reduce) {
          .edu-pulse,
          .edu-flow,
          .edu-reveal {
            animation: none !important;
          }
        }
      `}</style>

      {/* Ambient lighting */}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-48 top-40 -z-10 h-[500px] w-[500px] rounded-full bg-orange-500/[0.05] blur-[150px]"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 top-1/2 -z-10 h-[500px] w-[500px] rounded-full bg-cyan-500/[0.04] blur-[150px]"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-40 bottom-20 -z-10 h-[400px] w-[400px] rounded-full bg-purple-500/[0.04] blur-[150px]"
      />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">

        {/* Section heading */}

        <div className="mb-14">

          <div className="mb-5 flex items-center gap-3">

            <span className="h-px w-10 bg-orange-500" />

            <span className="font-mono text-xs tracking-[0.25em] text-orange-400">
              ACADEMIC JOURNEY
            </span>

          </div>

          <h2 className="text-4xl font-black tracking-tight text-white sm:text-6xl">

            From Foundations

            <span className="block bg-gradient-to-r from-orange-300 via-orange-500 to-red-600 bg-clip-text text-transparent">
              to Innovation.
            </span>

          </h2>

          <p className="mt-5 max-w-2xl text-sm leading-relaxed text-zinc-400 sm:text-base">

            A multidisciplinary academic journey from
            electrical engineering to computer science,
            brought to life through interactive 3D
            environments.

          </p>

        </div>

        {/* Academic summary */}

        <div className="mb-12 grid gap-4 sm:grid-cols-3">

          {[
            {
              icon: GraduationCap,
              value: '03',
              label: 'Academic Stages',
            },
            {
              icon: Layers,
              value: '02',
              label: 'Engineering Disciplines',
            },
            {
              icon: CalendarDays,
              value: '2027',
              label: 'Expected Graduation',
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

        {/* Main academic timeline */}

        <div className="relative">

          <div
            aria-hidden="true"
            className="absolute bottom-10 left-[19px] top-10 w-px bg-gradient-to-b from-orange-500 via-cyan-500/60 to-purple-500/40 sm:left-[27px]"
          />

          <div className="space-y-8">

            {educationEntries.map((entry) => {

              const Icon = entry.icon

              const isExpanded =
                expanded.includes(entry.id)

              return (
                <article
                  key={entry.id}
                  className="relative pl-12 sm:pl-20"
                >

                  {/* Timeline milestone */}

                  <div
                    className="absolute left-0 top-7 z-10 flex h-10 w-10 items-center justify-center rounded-full border bg-[#111111] sm:h-14 sm:w-14"
                    style={{
                      color: entry.color,
                      borderColor: `${entry.color}60`,
                      boxShadow: `0 0 25px ${entry.color}20`,
                    }}
                  >

                    <Icon className="h-5 w-5 sm:h-6 sm:w-6" />

                  </div>

                  {/* Academic card */}

                  <div
                    className="relative overflow-hidden rounded-3xl border bg-[#111111]"
                    style={{
                      borderColor: `${entry.color}30`,
                    }}
                  >

                    {/* Animated border */}

                    <div
                      className="edu-flow absolute inset-x-0 top-0 h-px"
                      style={{
                        backgroundImage:
                          `linear-gradient(90deg, transparent, ${entry.color}, transparent)`,
                      }}
                    />

                    <div className="grid lg:grid-cols-2">

                      {/* Qualification information */}

                      <div className="min-w-0 p-5 sm:p-8">

                        <div className="mb-5 flex flex-wrap items-center gap-3">

                          <span className="font-mono text-[10px] tracking-[0.2em] text-zinc-500">
                            MILESTONE / {entry.number}
                          </span>

                          <span
                            className="inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-[10px]"
                            style={{
                              color: entry.color,
                              borderColor: `${entry.color}30`,
                              backgroundColor: `${entry.color}08`,
                            }}
                          >

                            {entry.percentage === null ? (

                              <span
                                className="edu-pulse h-1.5 w-1.5 rounded-full"
                                style={{
                                  backgroundColor: entry.color,
                                }}
                              />

                            ) : (

                              <CheckCircle2 className="h-3 w-3" />

                            )}

                            {entry.status}

                          </span>

                        </div>

                        <h3 className="text-2xl font-black tracking-tight text-white sm:text-3xl">
                          {entry.qualification}
                        </h3>

                        <p
                          className="mt-2 text-sm font-semibold sm:text-lg"
                          style={{ color: entry.color }}
                        >
                          {entry.branch}
                        </p>

                        <div className="mt-6 space-y-4">

                          <div className="flex items-start gap-3">

                            <GraduationCap className="mt-0.5 h-4 w-4 shrink-0 text-zinc-500" />

                            <div>

                              <p className="text-sm font-medium leading-relaxed text-zinc-200">
                                {entry.institution}
                              </p>

                              {entry.board && (

                                <p className="mt-1 text-xs text-zinc-500">
                                  {entry.board}
                                </p>

                              )}

                            </div>

                          </div>

                          <div className="flex items-start gap-3">

                            <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-zinc-500" />

                            <span className="text-sm text-zinc-400">
                              {entry.location}
                            </span>

                          </div>

                          <div className="flex items-center gap-3">

                            <CalendarDays className="h-4 w-4 shrink-0 text-zinc-500" />

                            <span className="text-sm text-zinc-400">
                              {entry.duration}
                            </span>

                          </div>

                        </div>

                        {/* Academic score */}

                        {entry.percentage !== null && (

                          <div
                            className="mt-6 flex items-center gap-4 rounded-2xl border p-3"
                            style={{
                              borderColor: `${entry.color}20`,
                              backgroundColor: `${entry.color}05`,
                            }}
                          >

                            <PercentageRing
                              percentage={entry.percentage}
                              color={entry.color}
                            />

                            <div>

                              <p className="text-sm font-semibold text-white">
                                Final Percentage
                              </p>

                              <p className="mt-1 text-xs text-zinc-500">
                                Qualification completed
                              </p>

                            </div>

                          </div>

                        )}

                      </div>

                      {/* Interactive 3D environment */}

                      <div
                        className="relative flex min-w-0 flex-col justify-center overflow-hidden border-t border-white/[0.06] p-3 sm:p-5 lg:border-l lg:border-t-0"
                        style={{
                          background:
                            `radial-gradient(ellipse at center, ${entry.color}09, transparent 75%)`,
                        }}
                      >

                        <div className="relative flex items-center justify-between gap-2 px-2 pt-3">

                          <span
                            className="font-mono text-[9px] tracking-[0.15em] sm:text-[10px]"
                            style={{ color: entry.color }}
                          >
                            {entry.sceneTitle}
                          </span>

                          <div className="flex items-center gap-1.5">

                            <span
                              className="edu-pulse h-1.5 w-1.5 rounded-full"
                              style={{
                                backgroundColor: entry.color,
                              }}
                            />

                            <span className="font-mono text-[9px] text-zinc-500">
                              3D
                            </span>

                          </div>

                        </div>

                        <EducationScene type={entry.id} />

                        <p className="px-2 pb-3 text-center text-[10px] leading-relaxed text-zinc-500">
                          {entry.sceneDescription}
                        </p>

                      </div>

                    </div>

                    {/* Expandable academic information */}

                    <div className="border-t border-white/[0.07]">

                      <button
                        type="button"
                        aria-expanded={isExpanded}
                        aria-controls={`education-details-${entry.id}`}
                        onClick={() => toggleEntry(entry.id)}
                        className="flex w-full items-center justify-between gap-3 px-5 py-4 text-left transition-colors hover:bg-white/[0.03] focus-visible:outline-2 focus-visible:outline-orange-400 sm:px-8"
                      >

                        <span className="flex items-center gap-2 text-xs font-medium text-zinc-400">

                          <BookOpen
                            className="h-4 w-4"
                            style={{ color: entry.color }}
                          />

                          {isExpanded
                            ? 'Hide Academic Details'
                            : 'Explore Academic Details'}

                        </span>

                        <ChevronDown
                          className={`h-4 w-4 text-zinc-500 transition-transform ${
                            isExpanded ? 'rotate-180' : ''
                          }`}
                        />

                      </button>

                      <div
                        id={`education-details-${entry.id}`}
                        hidden={!isExpanded}
                      >

                        {isExpanded && (

                          <div className="edu-reveal px-5 pb-7 sm:px-8">

                            <p className="text-sm leading-relaxed text-zinc-400">
                              {entry.description}
                            </p>

                            <div className="mt-5 flex flex-wrap gap-2">

                              {entry.tags.map((tag) => (

                                <span
                                  key={tag}
                                  className="rounded-lg border px-3 py-2 text-xs"
                                  style={{
                                    color: entry.color,
                                    borderColor: `${entry.color}20`,
                                    backgroundColor: `${entry.color}05`,
                                  }}
                                >
                                  {tag}
                                </span>

                              ))}

                            </div>

                          </div>

                        )}

                      </div>

                    </div>

                  </div>

                </article>
              )
            })}

          </div>

        </div>

        {/* Academic evolution timeline */}

        <div className="mt-12 rounded-3xl border border-orange-500/15 bg-[#111111] p-6 sm:p-9">

          <div className="mb-8 flex items-center gap-3">

            <TrendingUp className="h-5 w-5 text-orange-400" />

            <h3 className="text-lg font-bold text-white">
              Academic Evolution
            </h3>

          </div>

          <div className="relative grid grid-cols-3 gap-2">

            <div className="absolute left-[16.66%] right-[16.66%] top-6 h-px bg-gradient-to-r from-purple-500 via-cyan-500 to-orange-500" />

            {[
              {
                year: '2019',
                label: 'Matriculation',
                icon: School,
                color: '#a78bfa',
              },
              {
                year: '2023',
                label: 'Diploma Completed',
                icon: Zap,
                color: '#22d3ee',
              },
              {
                year: '2027',
                label: 'Expected Graduation',
                icon: GraduationCap,
                color: '#fb923c',
              },
            ].map((milestone) => (

              <div
                key={milestone.year}
                className="relative flex flex-col items-center text-center"
              >

                <div
                  className="relative z-10 flex h-12 w-12 items-center justify-center rounded-full border bg-[#111111]"
                  style={{
                    color: milestone.color,
                    borderColor: `${milestone.color}50`,
                    boxShadow: `0 0 20px ${milestone.color}15`,
                  }}
                >

                  <milestone.icon className="h-5 w-5" />

                </div>

                <p
                  className="mt-4 text-xl font-black sm:text-3xl"
                  style={{ color: milestone.color }}
                >
                  {milestone.year}
                </p>

                <p className="mt-2 text-[10px] leading-relaxed text-zinc-400 sm:text-xs">
                  {milestone.label}
                </p>

              </div>

            ))}

          </div>

        </div>

        {/* Computer science coursework */}

        <div className="mb-6 mt-16 flex flex-wrap items-end justify-between gap-4">

          <div>

            <p className="mb-2 font-mono text-[10px] tracking-[0.2em] text-orange-400">
              COMPUTER SCIENCE CURRICULUM
            </p>

            <h3 className="text-2xl font-bold text-white sm:text-3xl">
              Relevant Coursework
            </h3>

          </div>

          <span className="rounded-xl border border-orange-500/20 bg-orange-500/5 px-4 py-2 font-mono text-xs text-orange-400">
            06 SUBJECTS
          </span>

        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">

          {coursework.map((course, index) => {

            const Icon = course.icon

            return (
              <article
                key={course.name}
                className="group relative overflow-hidden rounded-2xl border border-white/10 bg-[#111111] p-6 transition-all duration-300 hover:border-orange-500/30 motion-safe:hover:-translate-y-1"
              >

                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-10 -top-10 h-28 w-28 rounded-full opacity-0 blur-[45px] transition-opacity duration-500 group-hover:opacity-100"
                  style={{
                    backgroundColor: `${course.color}25`,
                  }}
                />

                <div className="relative">

                  <div className="mb-5 flex items-center justify-between">

                    <div
                      className="flex h-11 w-11 items-center justify-center rounded-xl border"
                      style={{
                        color: course.color,
                        backgroundColor: `${course.color}10`,
                        borderColor: `${course.color}25`,
                      }}
                    >

                      <Icon className="h-5 w-5" />

                    </div>

                    <span className="font-mono text-[10px] tracking-widest text-zinc-600">
                      / {String(index + 1).padStart(2, '0')}
                    </span>

                  </div>

                  <h4 className="text-sm font-bold leading-relaxed text-white sm:text-base">
                    {course.name}
                  </h4>

                  <p className="mt-3 text-sm leading-relaxed text-zinc-400">
                    {course.description}
                  </p>

                </div>

              </article>
            )
          })}

        </div>

        {/* Areas of interest */}

        <div className="mt-14">

          <div className="mb-6">

            <p className="mb-2 font-mono text-[10px] tracking-[0.2em] text-orange-400">
              BEYOND THE CURRICULUM
            </p>

            <h3 className="text-2xl font-bold text-white sm:text-3xl">
              Areas of Interest
            </h3>

          </div>

          <div className="grid gap-4 md:grid-cols-3">

            {focusAreas.map((area) => {

              const Icon = area.icon

              return (
                <article
                  key={area.title}
                  className="rounded-2xl border border-white/10 bg-[#111111] p-6 transition-colors hover:border-orange-500/30"
                >

                  <div
                    className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl border"
                    style={{
                      color: area.color,
                      backgroundColor: `${area.color}10`,
                      borderColor: `${area.color}30`,
                    }}
                  >

                    <Icon className="h-6 w-6" />

                  </div>

                  <h4 className="font-bold text-white">
                    {area.title}
                  </h4>

                  <p className="mt-3 text-sm leading-relaxed text-zinc-400">
                    {area.description}
                  </p>

                </article>
              )
            })}

          </div>

        </div>

        {/* Academic philosophy */}

        <div className="mt-10 rounded-3xl border border-orange-500/15 bg-gradient-to-r from-[#1c120b] via-[#111111] to-[#111111] p-6 sm:p-8">

          <div className="flex flex-col gap-5 sm:flex-row sm:items-center">

            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-orange-500/20 bg-orange-500/10">

              <Sparkles className="h-7 w-7 text-orange-400" />

            </div>

            <div className="flex-1">

              <h3 className="text-lg font-bold text-white">
                Two Engineering Disciplines. One Vision.
              </h3>

              <p className="mt-2 text-sm leading-relaxed text-zinc-400">

                Combining an electrical engineering
                foundation with computer science to
                approach technical challenges from
                multiple perspectives and build
                meaningful digital solutions.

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

        {/* Certifications navigation */}

        <div className="mt-5 flex flex-col items-start justify-between gap-4 rounded-2xl border border-white/10 bg-[#111111] p-5 sm:flex-row sm:items-center">

          <div className="flex items-center gap-3">

            <Award className="h-5 w-5 text-orange-400" />

            <p className="text-sm text-zinc-400">
              Continuing education through professional certifications.
            </p>

          </div>

          <a
            href="#certifications"
            className="inline-flex items-center gap-2 text-xs font-medium text-orange-400 hover:text-orange-300"
          >

            View Certifications

            <ArrowUpRight className="h-4 w-4" />

          </a>

        </div>

        {/* Section footer */}

        <div className="mt-12 text-center">

          <p className="font-mono text-[10px] tracking-[0.25em] text-zinc-500">
            LEARN. EVOLVE. INNOVATE.
          </p>

          <div className="mx-auto mt-5 h-px w-24 bg-gradient-to-r from-transparent via-orange-500 to-transparent" />

        </div>

      </div>

    </section>
  )
}
