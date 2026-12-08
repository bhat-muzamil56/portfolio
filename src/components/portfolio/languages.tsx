
'use client'

import { useState } from 'react'
import type { MouseEvent } from 'react'
import {
  Globe,
  Languages as LanguagesIcon,
  MessageCircle,
  BookOpen,
  PenLine,
  AudioLines,
  ArrowUpRight,
  CheckCircle2,
  Radio,
  Network,
} from 'lucide-react'

const languages = [
  {
    id: '01',
    name: 'English',
    nativeName: 'English',
    greeting: 'Hello',
    level: 'Professional',
    color: '#60a5fa',
    description:
      'Fluent in reading, writing and speaking. Used as my primary language for academic and professional communication.',
    context: 'Academic & Professional',
    direction: 'ltr',
  },
  {
    id: '02',
    name: 'Hindi',
    nativeName: 'हिन्दी',
    greeting: 'नमस्ते',
    level: 'Professional',
    color: '#fb923c',
    description:
      'Proficient in spoken and written Hindi, supporting everyday communication and professional interactions across India.',
    context: 'Social & Professional',
    direction: 'ltr',
  },
  {
    id: '03',
    name: 'Urdu',
    nativeName: 'اردو',
    greeting: 'السلام علیکم',
    level: 'Native',
    color: '#34d399',
    description:
      'A native language with deep cultural roots. Comfortable with both formal and conversational Urdu.',
    context: 'Cultural & Personal',
    direction: 'rtl',
  },
  {
    id: '04',
    name: 'Kashmiri',
    nativeName: 'کٲشُر',
    greeting: 'آداب',
    level: 'Native',
    color: '#c084fc',
    description:
      'My mother tongue from the Kashmir Valley, connecting me to my heritage, community and cultural identity.',
    context: 'Mother Tongue & Heritage',
    direction: 'rtl',
  },
]

export function Languages() {
  const [active, setActive] = useState(0)
  const selected = languages[active]

  function handleMouseMove(
    event: MouseEvent<HTMLButtonElement>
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
    <section
      id="languages"
      className="relative isolate scroll-mt-32 overflow-hidden bg-[#090909] py-24 sm:py-32"
    >
      <style>{`
        @keyframes languageSpin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }

        @keyframes languageReverseSpin {
          from { transform: rotate(360deg); }
          to { transform: rotate(0deg); }
        }

        @keyframes languageFloat {
          0%, 100% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(-10px);
          }
        }

        @keyframes languagePulse {
          0%, 100% {
            opacity: 0.35;
          }
          50% {
            opacity: 0.9;
          }
        }

        @keyframes languageWave {
          0%, 100% {
            transform: scaleY(0.35);
          }
          50% {
            transform: scaleY(1);
          }
        }

        @keyframes languageReveal {
          from {
            opacity: 0;
            transform: translateY(8px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .language-spin {
          animation: languageSpin 24s linear infinite;
        }

        .language-reverse-spin {
          animation: languageReverseSpin 18s linear infinite;
        }

        .language-float {
          animation: languageFloat 6s ease-in-out infinite;
        }

        .language-pulse {
          animation: languagePulse 4s ease-in-out infinite;
        }

        .language-wave {
          animation: languageWave 1.4s ease-in-out infinite;
          transform-origin: center;
        }

        .language-reveal {
          animation: languageReveal 0.4s ease-out both;
        }

        @media (prefers-reduced-motion: reduce) {
          .language-spin,
          .language-reverse-spin,
          .language-float,
          .language-pulse,
          .language-wave,
          .language-reveal {
            animation: none !important;
          }
        }
      `}</style>

      {/* Ambient lighting */}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-40 top-20 -z-10 h-[450px] w-[450px] rounded-full bg-orange-500/[0.05] blur-[140px]"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 bottom-20 -z-10 h-[450px] w-[450px] rounded-full bg-blue-500/[0.04] blur-[140px]"
      />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">

        {/* Section heading */}

        <div className="mb-12">

          <div className="mb-5 flex items-center gap-3">

            <span className="h-px w-10 bg-orange-500" />

            <span className="font-mono text-xs tracking-[0.25em] text-orange-400">
              LANGUAGES & COMMUNICATION
            </span>

          </div>

          <h2 className="text-4xl font-black tracking-tight text-white sm:text-6xl">

            Beyond Borders.

            <span className="block bg-gradient-to-r from-orange-300 via-orange-500 to-red-600 bg-clip-text text-transparent">
              Connected by Words.
            </span>

          </h2>

          <p className="mt-5 max-w-2xl text-sm leading-relaxed text-zinc-400 sm:text-base">
            Four languages, diverse perspectives and
            one passion for meaningful communication.
            Connecting people through technology,
            culture and understanding.
          </p>

        </div>

        {/* Main interactive dashboard */}

        <div className="overflow-hidden rounded-[28px] border border-white/10 bg-[#111111]">

          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 px-6 py-4">

            <div className="flex items-center gap-3">

              <Network className="h-5 w-5 text-orange-400" />

              <span className="font-mono text-[10px] tracking-widest text-zinc-400">
                MULTILINGUAL NETWORK
              </span>

            </div>

            <div className="flex items-center gap-2">

              <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400 motion-reduce:animate-none" />

              <span className="font-mono text-[10px] text-emerald-400">
                04 LANGUAGES
              </span>

            </div>

          </div>

          <div className="grid lg:grid-cols-2">

            {/* Animated globe */}

            <div className="relative flex min-h-[370px] items-center justify-center overflow-hidden border-b border-white/10 bg-[#0b0b0b] sm:min-h-[460px] lg:border-b-0 lg:border-r">

              <div
                aria-hidden="true"
                className="absolute inset-0 opacity-30"
                style={{
                  backgroundImage: `
                    linear-gradient(#ffffff08 1px, transparent 1px),
                    linear-gradient(90deg, #ffffff08 1px, transparent 1px)
                  `,
                  backgroundSize: '30px 30px',
                }}
              />

              <div
                aria-hidden="true"
                className="language-pulse absolute h-56 w-56 rounded-full blur-[80px] transition-colors duration-500"
                style={{
                  backgroundColor: `${selected.color}25`,
                }}
              />

              <div className="absolute left-5 top-5">

                <p className="font-mono text-[9px] tracking-widest text-zinc-500">
                  COMMUNICATION SYSTEM
                </p>

                <p
                  className="mt-2 font-mono text-xs"
                  style={{ color: selected.color }}
                >
                  ACTIVE: {selected.name.toUpperCase()}
                </p>

              </div>

              <div className="relative aspect-square w-[270px] sm:w-[350px]">

                {/* Outer orbit */}

                <div
                  className="language-spin absolute inset-0 rounded-full border border-dashed"
                  style={{
                    borderColor: `${selected.color}40`,
                  }}
                >

                  <span
                    className="absolute left-1/2 top-0 h-2.5 w-2.5 rounded-full"
                    style={{
                      background: selected.color,
                      boxShadow: `0 0 18px ${selected.color}`,
                    }}
                  />

                  <span
                    className="absolute bottom-0 left-1/2 h-2 w-2 rounded-full"
                    style={{
                      background: selected.color,
                      boxShadow: `0 0 12px ${selected.color}`,
                    }}
                  />

                </div>

                {/* Inner orbit */}

                <div
                  className="language-reverse-spin absolute inset-[9%] rounded-full border"
                  style={{
                    borderColor: `${selected.color}20`,
                  }}
                >

                  <span
                    className="absolute right-0 top-1/2 h-2 w-2 rounded-full"
                    style={{
                      background: selected.color,
                      boxShadow: `0 0 15px ${selected.color}`,
                    }}
                  />

                </div>

                {/* Digital sphere */}

                <div className="language-float absolute inset-[19%]">

                  <svg
                    viewBox="0 0 240 240"
                    className="h-full w-full"
                    aria-hidden="true"
                  >

                    <defs>

                      <radialGradient id="languageSphere">
                        <stop
                          offset="0%"
                          stopColor={selected.color}
                          stopOpacity="0.22"
                        />
                        <stop
                          offset="100%"
                          stopColor="#090909"
                        />
                      </radialGradient>

                      <clipPath id="languageSphereClip">
                        <circle cx="120" cy="120" r="105" />
                      </clipPath>

                    </defs>

                    <circle
                      cx="120"
                      cy="120"
                      r="105"
                      fill="url(#languageSphere)"
                      stroke={selected.color}
                      strokeWidth="1.5"
                    />

                    <g
                      clipPath="url(#languageSphereClip)"
                      stroke={selected.color}
                      strokeWidth="0.8"
                      fill="none"
                      opacity="0.45"
                    >

                      <ellipse
                        cx="120" cy="120"
                        rx="28" ry="105"
                      />

                      <ellipse
                        cx="120" cy="120"
                        rx="65" ry="105"
                      />

                      <ellipse
                        cx="120" cy="120"
                        rx="92" ry="105"
                      />

                      <ellipse
                        cx="120" cy="120"
                        rx="105" ry="30"
                      />

                      <ellipse
                        cx="120" cy="120"
                        rx="105" ry="65"
                      />

                      <ellipse
                        cx="120" cy="120"
                        rx="105" ry="90"
                      />

                      <path d="M15 120 H225" />

                      <path d="M120 15 V225" />

                    </g>

                    <g
                      fill={selected.color}
                      stroke="#090909"
                      strokeWidth="2"
                    >
                      <circle cx="76" cy="80" r="5" />
                      <circle cx="160" cy="95" r="5" />
                      <circle cx="125" cy="155" r="5" />
                      <circle cx="185" cy="145" r="4" />
                    </g>

                    <g
                      fill="none"
                      stroke={selected.color}
                      strokeWidth="1.5"
                      opacity="0.7"
                    >
                      <path d="M76 80 Q120 35 160 95" />
                      <path d="M160 95 Q195 110 185 145" />
                      <path d="M76 80 Q65 145 125 155" />
                      <path d="M125 155 Q160 180 185 145" />
                    </g>

                  </svg>

                  <div className="absolute inset-0 flex items-center justify-center">

                    <div
                      className="rounded-2xl border bg-[#090909]/90 p-4 backdrop-blur-md"
                      style={{
                        borderColor: `${selected.color}60`,
                        boxShadow: `0 0 30px ${selected.color}20`,
                      }}
                    >

                      <Globe
                        className="h-10 w-10"
                        style={{ color: selected.color }}
                        strokeWidth={1.4}
                      />

                    </div>

                  </div>

                </div>

                {/* Floating language selectors */}

                {languages.map((lang, index) => {

                  const positions = [
                    'left-1/2 top-0 -translate-x-1/2',
                    'right-0 top-1/2 -translate-y-1/2',
                    'bottom-0 left-1/2 -translate-x-1/2',
                    'left-0 top-1/2 -translate-y-1/2',
                  ]

                  return (
                    <button
                      key={lang.id}
                      type="button"
                      onClick={() => setActive(index)}
                      aria-pressed={active === index}
                      className={`absolute z-10 rounded-xl border px-3 py-2 text-[10px] font-bold backdrop-blur-xl transition-all hover:scale-105 ${positions[index]}`}
                      style={{
                        color: lang.color,
                        borderColor:
                          active === index
                            ? lang.color
                            : `${lang.color}30`,
                        backgroundColor: '#111111',
                        boxShadow:
                          active === index
                            ? `0 0 20px ${lang.color}35`
                            : 'none',
                      }}
                    >
                      {lang.name}
                    </button>
                  )
                })}

              </div>

              <div className="absolute bottom-5 flex items-center gap-2">

                <Radio
                  className="h-4 w-4"
                  style={{ color: selected.color }}
                />

                <span className="font-mono text-[9px] tracking-widest text-zinc-500">
                  GLOBAL COMMUNICATION
                </span>

              </div>

            </div>

            {/* Selected language information */}

            <div
              key={selected.id}
              className="language-reveal flex flex-col justify-center p-6 sm:p-10"
            >

              <div className="mb-6 flex items-center justify-between">

                <span
                  className="rounded-full border px-3 py-1.5 font-mono text-[10px]"
                  style={{
                    color: selected.color,
                    borderColor: `${selected.color}40`,
                    backgroundColor: `${selected.color}10`,
                  }}
                >
                  {selected.level.toUpperCase()}
                </span>

                <span className="font-mono text-xs text-zinc-500">
                  {selected.id} / 04
                </span>

              </div>

              <p
                dir={selected.direction === 'rtl' ? 'rtl' : 'ltr'}
                className="mb-4 text-left text-5xl font-bold leading-relaxed sm:text-6xl"
                style={{ color: selected.color }}
              >
                {selected.nativeName}
              </p>

              <h3 className="text-2xl font-bold text-white">
                {selected.name}
              </h3>

              <p className="mt-2 text-xs text-zinc-500">
                {selected.context}
              </p>

              <p className="mt-5 text-sm leading-relaxed text-zinc-400">
                {selected.description}
              </p>

              {/* Greeting display */}

              <div className="mt-7 rounded-2xl border border-white/10 bg-[#090909] p-5">

                <div className="mb-4 flex items-center gap-2">

                  <MessageCircle
                    className="h-4 w-4"
                    style={{ color: selected.color }}
                  />

                  <span className="font-mono text-[10px] tracking-widest text-zinc-500">
                    A SIMPLE GREETING
                  </span>

                </div>

                <div className="flex items-center justify-between gap-4">

                  <p
                    dir={selected.direction === 'rtl' ? 'rtl' : 'ltr'}
                    className="text-2xl font-semibold leading-relaxed"
                    style={{ color: selected.color }}
                  >
                    {selected.greeting}
                  </p>

                  {/* Decorative waveform */}

                  <div
                    aria-hidden="true"
                    className="flex h-10 shrink-0 items-center gap-1"
                  >

                    {Array.from({ length: 9 }, (_, i) => (

                      <span
                        key={i}
                        className="language-wave w-[3px] rounded-full"
                        style={{
                          height: `${12 + (i % 4) * 8}px`,
                          backgroundColor: selected.color,
                          animationDelay: `${i * 0.12}s`,
                        }}
                      />

                    ))}

                  </div>

                </div>

              </div>

              {/* Language context */}

              <div className="mt-6 flex items-center gap-3">

                <CheckCircle2
                  className="h-5 w-5 shrink-0"
                  style={{ color: selected.color }}
                />

                <span className="text-sm text-zinc-300">
                  {selected.level} proficiency
                </span>

              </div>

            </div>

          </div>

        </div>

        {/* Interactive language cards */}

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">

          {languages.map((lang, index) => (

            <button
              key={lang.id}
              type="button"
              onClick={() => setActive(index)}
              onMouseMove={handleMouseMove}
              aria-pressed={active === index}
              className="group relative overflow-hidden rounded-3xl border bg-[#111111] p-6 text-left transition-all duration-300 hover:-translate-y-1 motion-reduce:transform-none"
              style={{
                borderColor:
                  active === index
                    ? `${lang.color}90`
                    : '#ffffff12',
                boxShadow:
                  active === index
                    ? `0 0 30px ${lang.color}10`
                    : 'none',
              }}
            >

              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 opacity-0 transition-opacity group-hover:opacity-100"
                style={{
                  background: `radial-gradient(200px circle at var(--mx, 50%) var(--my, 50%), ${lang.color}20, transparent 75%)`,
                }}
              />

              <div className="relative mb-6 flex items-center justify-between">

                <span
                  className="font-mono text-[10px]"
                  style={{ color: lang.color }}
                >
                  LANGUAGE / {lang.id}
                </span>

                <ArrowUpRight
                  className="h-4 w-4"
                  style={{ color: lang.color }}
                />

              </div>

              <div
                className="relative mb-5 flex min-h-24 items-center justify-center rounded-2xl border"
                style={{
                  borderColor: `${lang.color}20`,
                  background: `radial-gradient(ellipse, ${lang.color}15, #090909)`,
                }}
              >

                <span
                  dir={lang.direction === 'rtl' ? 'rtl' : 'ltr'}
                  className="text-3xl font-bold leading-relaxed"
                  style={{
                    color: lang.color,
                    textShadow: `0 0 20px ${lang.color}40`,
                  }}
                >
                  {lang.nativeName}
                </span>

              </div>

              <h3 className="relative text-lg font-bold text-white">
                {lang.name}
              </h3>

              <div className="relative mt-3 flex items-center gap-2">

                <span
                  className="h-1.5 w-1.5 rounded-full"
                  style={{
                    backgroundColor: lang.color,
                    boxShadow: `0 0 10px ${lang.color}`,
                  }}
                />

                <span
                  className="text-xs font-medium"
                  style={{ color: lang.color }}
                >
                  {lang.level}
                </span>

              </div>

              <p className="relative mt-4 text-xs leading-relaxed text-zinc-500">
                {lang.context}
              </p>

            </button>

          ))}

        </div>

        {/* Communication overview */}

        <div className="mt-10 rounded-3xl border border-white/10 bg-[#111111] p-6 sm:p-8">

          <div className="mb-7 flex items-center gap-3">

            <LanguagesIcon className="h-6 w-6 text-orange-400" />

            <h3 className="text-xl font-bold text-white">
              Communication & Identity
            </h3>

          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">

            {[
              {
                icon: MessageCircle,
                title: 'Speaking',
                description: 'Multilingual conversations',
              },
              {
                icon: BookOpen,
                title: 'Reading',
                description: 'Academic and cultural learning',
              },
              {
                icon: PenLine,
                title: 'Writing',
                description: 'Written communication',
              },
              {
                icon: AudioLines,
                title: 'Listening',
                description: 'Understanding diverse perspectives',
              },
            ].map((item) => (

              <div
                key={item.title}
                className="rounded-2xl border border-white/10 bg-[#090909] p-5"
              >

                <item.icon className="mb-4 h-6 w-6 text-orange-400" />

                <h4 className="font-semibold text-white">
                  {item.title}
                </h4>

                <p className="mt-2 text-xs leading-relaxed text-zinc-500">
                  {item.description}
                </p>

              </div>

            ))}

          </div>

        </div>

        {/* Bottom signature */}

        <div className="mt-12 text-center">

          <p className="font-mono text-[10px] tracking-[0.25em] text-zinc-500">
            FOUR LANGUAGES. ONE IDENTITY.
          </p>

          <div className="mx-auto mt-5 h-px w-24 bg-gradient-to-r from-transparent via-orange-500 to-transparent" />

        </div>

      </div>

    </section>
  )
}
