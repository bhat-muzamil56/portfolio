'use client'

import { motion } from 'framer-motion'
import {
  ShieldCheck,
  BrainCircuit,
  Code2,
  GraduationCap,
  Cloud,
  MapPin,
  ArrowUpRight,
  BriefcaseBusiness,
  Award,
  Terminal,
  Sparkles,
} from 'lucide-react'

const highlights = [
  {
    number: '01',
    icon: ShieldCheck,
    title: 'Cybersecurity',
    description:
      'Ethical hacking, vulnerability assessment, network scanning, and incident response methodologies.',
    tools: ['Wireshark', 'Nmap', 'Ethical Hacking'],
    color: 'text-orange-400',
    background: 'bg-orange-500/10',
  },
  {
    number: '02',
    icon: BrainCircuit,
    title: 'Artificial Intelligence',
    description:
      'Exploring generative AI, AI API integration, and intelligent applications for real-world challenges.',
    tools: ['Generative AI', 'AI APIs', 'Prompt Engineering'],
    color: 'text-purple-400',
    background: 'bg-purple-500/10',
  },
  {
    number: '03',
    icon: Code2,
    title: 'Software Development',
    description:
      'Building responsive applications with modern web technologies, Python, Flask, and secure coding practices.',
    tools: ['Python', 'Next.js', 'TypeScript'],
    color: 'text-cyan-400',
    background: 'bg-cyan-500/10',
  },
  {
    number: '04',
    icon: Cloud,
    title: 'Cloud Computing',
    description:
      'Developing cloud-powered applications using managed databases, authentication, storage, and deployment services.',
    tools: ['Supabase', 'PostgreSQL', 'Vercel'],
    color: 'text-blue-400',
    background: 'bg-blue-500/10',
  },
]

const stats = [
  {
    number: '6+',
    label: 'Certifications',
    icon: Award,
  },
  {
    number: '02',
    label: 'Projects',
    icon: Code2,
  },
  {
    number: '01',
    label: 'Internship',
    icon: BriefcaseBusiness,
  },
]

export function About() {
  const reduceMotion = false

  return (
    <section
      id="about"
      className="relative scroll-mt-28 overflow-hidden bg-[#090909] py-24 sm:py-32"
    >
      {/* Background effects */}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-40 top-20 h-[450px] w-[450px] rounded-full bg-orange-600/[0.06] blur-[150px]"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 bottom-0 h-[400px] w-[400px] rounded-full bg-red-600/[0.04] blur-[150px]"
      />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">

        {/* Section heading */}

        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: reduceMotion ? 0 : 0.6 }}
          className="mb-14"
        >
          <div className="mb-5 flex items-center gap-3">
            <span className="h-px w-10 bg-orange-500" />

            <span className="font-mono text-xs tracking-[0.3em] text-orange-400">
              GET TO KNOW ME
            </span>
          </div>

          <h2 className="text-4xl font-black tracking-tight text-white sm:text-6xl">
            Beyond the
            <span className="block bg-gradient-to-r from-orange-300 via-orange-500 to-red-600 bg-clip-text text-transparent">
              Code.
            </span>
          </h2>

          <p className="mt-5 max-w-xl text-sm leading-relaxed text-zinc-400 sm:text-base">
            A curious mind, a passion for technology, and a
            commitment to continuous learning.
          </p>
        </motion.div>

        {/* Main bento grid */}

        <div className="grid items-start gap-6 lg:grid-cols-12">

          {/* Personal introduction */}

          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: reduceMotion ? 0 : 0.6 }}
            className="relative overflow-hidden rounded-3xl border border-white/10 bg-[#111111] p-6 sm:p-9 lg:col-span-7"
          >
            <div className="pointer-events-none absolute right-0 top-0 h-48 w-48 rounded-full bg-orange-500/[0.05] blur-[80px]" />

            <div className="relative">

              <div className="mb-7 flex items-center justify-between gap-3">

                <div className="flex items-center gap-3">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-orange-500/20 bg-orange-500/10">
                    <Terminal className="h-6 w-6 text-orange-400" />
                  </div>

                  <div>
                    <p className="font-mono text-[10px] tracking-widest text-orange-400">
                      PERSONAL PROFILE
                    </p>
                    <p className="mt-1 text-xs text-zinc-500">
                      Developer / Learner
                    </p>
                  </div>
                </div>

                <Sparkles className="h-5 w-5 text-orange-400" />

              </div>

              <h3 className="mb-6 text-2xl font-bold text-white sm:text-4xl">
                Hi, I&apos;m{' '}
                <span className="text-orange-400">
                  Muzamil Arshid.
                </span>
              </h3>

              <div className="space-y-5 text-sm leading-[1.9] text-zinc-400 sm:text-base">

                <p>
                  I&apos;m a B.E. Computer Science and Engineering
                  student at{' '}
                  <span className="font-medium text-white">
                    Nehru Institute of Engineering and Technology,
                    Coimbatore
                  </span>
                  , affiliated with Anna University.
                </p>

                <p>
                  My interests lie at the intersection of
                  cybersecurity, artificial intelligence, software
                  development, and cloud computing. I enjoy turning
                  ideas into practical digital solutions while
                  continuously improving my technical knowledge.
                </p>

                <p>
                  My projects include EduCloud, a cloud-based
                  e-learning platform, and a Secure Password Manager
                  built using Python and Flask.
                </p>

                <p>
                  I have completed a cybersecurity internship at
                  CODTECH IT Solutions and earned certifications
                  from organizations including Intel, Deloitte,
                  TATA, and the University of Maryland.
                </p>

              </div>

              <div className="mt-8 flex flex-wrap gap-3">

                <div className="flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-4 py-2 text-xs text-zinc-400">
                  <MapPin className="h-4 w-4 text-orange-400" />
                  Jammu &amp; Kashmir, India
                </div>

                <div className="flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-4 py-2 text-xs text-zinc-400">
                  <GraduationCap className="h-4 w-4 text-orange-400" />
                  B.E. CSE
                </div>

              </div>

              <div className="mt-8 border-t border-white/10 pt-6">
                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-orange-400 transition-colors hover:text-orange-300"
                >
                  Let&apos;s connect
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>

            </div>
          </motion.div>

          {/* Expertise cards */}

          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-5">

            {highlights.map((item, index) => {
              const Icon = item.icon

              return (
                <motion.article
                  key={item.title}
                  initial={
                    reduceMotion
                      ? false
                      : { opacity: 0, y: 25 }
                  }
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: reduceMotion ? 0 : 0.5,
                    delay: reduceMotion ? 0 : index * 0.08,
                  }}
                  className="group relative flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#111111] p-5 transition-all duration-300 hover:border-orange-500/40 hover:bg-[#15120f] motion-safe:hover:-translate-y-1"
                >

                  <span className="absolute right-4 top-4 font-mono text-[10px] text-zinc-600">
                    / {item.number}
                  </span>

                  <div
                    className={`mb-5 flex h-12 w-12 items-center justify-center rounded-xl ${item.background}`}
                  >
                    <Icon className={`h-6 w-6 ${item.color}`} />
                  </div>

                  <h3 className="mb-3 text-base font-bold text-white">
                    {item.title}
                  </h3>

                  <p className="mb-5 text-xs leading-relaxed text-zinc-400">
                    {item.description}
                  </p>

                  <div className="mt-auto flex flex-wrap gap-1.5">

                    {item.tools.map((tool) => (
                      <span
                        key={tool}
                        className="rounded-md border border-white/10 bg-white/[0.03] px-2 py-1 text-[10px] text-zinc-400"
                      >
                        {tool}
                      </span>
                    ))}

                  </div>

                </motion.article>
              )
            })}

          </div>

        </div>

        {/* Statistics */}

        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-3">

          {stats.map((stat, index) => {
            const Icon = stat.icon

            return (
              <motion.div
                key={stat.label}
                initial={
                  reduceMotion
                    ? false
                    : { opacity: 0, y: 20 }
                }
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: reduceMotion ? 0 : 0.5,
                  delay: reduceMotion ? 0 : index * 0.1,
                }}
                className="group flex items-center justify-between rounded-2xl border border-white/10 bg-[#111111] p-6 transition-all duration-300 hover:border-orange-500/30"
              >

                <div>
                  <div className="text-4xl font-black tracking-tight text-orange-400 sm:text-5xl">
                    {stat.number}
                  </div>

                  <p className="mt-2 text-sm text-zinc-400">
                    {stat.label}
                  </p>
                </div>

                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-orange-500/[0.07]">
                  <Icon className="h-7 w-7 text-orange-400" />
                </div>

              </motion.div>
            )
          })}

        </div>

        {/* Internship highlight */}

        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: reduceMotion ? 0 : 0.6 }}
          className="relative mt-6 overflow-hidden rounded-3xl border border-orange-500/15 bg-gradient-to-r from-[#18110b] via-[#111111] to-[#111111] p-6 sm:p-8"
        >

          <div className="flex flex-col gap-6 sm:flex-row sm:items-center">

            <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl border border-orange-500/20 bg-orange-500/10">
              <BriefcaseBusiness className="h-8 w-8 text-orange-400" />
            </div>

            <div className="flex-1">

              <p className="mb-2 font-mono text-[10px] tracking-[0.2em] text-orange-400">
                PRACTICAL EXPERIENCE
              </p>

              <h3 className="text-xl font-bold text-white">
                Cybersecurity Internship
              </h3>

              <p className="mt-1 text-sm font-medium text-orange-400">
                CODTECH IT Solutions
              </p>

              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-zinc-400">
                Gained practical exposure to ethical hacking,
                network scanning, vulnerability assessment, and
                cybersecurity methodologies.
              </p>

            </div>

            <div className="self-start rounded-full border border-green-500/20 bg-green-500/5 px-4 py-2 text-xs text-green-400 sm:self-center">
              Completed
            </div>

          </div>

        </motion.div>

        {/* Bottom quote */}

        <div className="mt-12 text-center">

          <p className="font-mono text-[10px] tracking-[0.25em] text-zinc-500">
            ALWAYS LEARNING. ALWAYS BUILDING.
          </p>

          <div className="mx-auto mt-5 h-px w-24 bg-gradient-to-r from-transparent via-orange-500 to-transparent" />

        </div>

      </div>
    </section>
  )
}
