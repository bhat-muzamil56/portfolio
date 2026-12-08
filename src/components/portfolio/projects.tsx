'use client'

import { motion } from 'framer-motion'
import {
  ArrowUpRight,
  Github,
  Globe,
  ShieldCheck,
  GraduationCap,
  Cloud,
  Users,
  Award,
  LockKeyhole,
  Database,
  Code2,
  UtensilsCrossed,
} from 'lucide-react'

const projects = [
  {
    id: '01',
    title: 'EduCloud',
    subtitle: 'Smart E-Learning Platform',
    category: 'FULL-STACK / CLOUD COMPUTING',
    description:
      'A cloud-powered learning platform connecting students, teachers, and administrators through a centralized digital learning environment.',
    techStack: [
      'Next.js',
      'React',
      'TypeScript',
      'Supabase',
      'PostgreSQL',
      'Vercel',
      'Tailwind CSS',
    ],
    githubUrl: 'https://github.com/bhat-muzamil56',
    liveUrl: 'https://educloud-iota.vercel.app',
    featured: true,
    features: [
      'Role-Based Authentication',
      'Course & Lesson Management',
      'Quizzes & Learning Progress',
      'Digital Certificates',
    ],
  },
  {
    id: '02',
    title: 'Secure Password Manager',
    subtitle: 'Cybersecurity Application',
    category: 'PYTHON / CYBERSECURITY',
    description:
      'A password management application built with Python and Flask, featuring encrypted credential storage, user authentication, and a clean interface for managing passwords.',
    techStack: [
      'Python',
      'Flask',
      'Cryptography',
      'SQL',
    ],
    githubUrl: 'https://github.com/bhat-muzamil56',
    liveUrl: '',
    featured: false,
    features: [
      'Credential Encryption',
      'User Authentication',
      'Password Management',
      'Database Integration',
    ],
  },
  {
    id: '03',
    title: 'TasteIn',
    subtitle: 'Global Food Discovery Platform',
    category: 'WEB DEVELOPMENT / FOOD DISCOVERY',
    description: 'Explore global cuisines, restaurants, cafes, street food, tea and coffee through a modern food discovery platform with search, filters and a shopping cart interface.',
    techStack: [],
    githubUrl: 'https://github.com/bhat-muzamil56',
    liveUrl: 'https://m19au6fj5he1-d.space-z.ai/',
    featured: false,
    features: [
      '85 Dishes & Global Cuisines',
      'Restaurant & Cafe Listings',
      'Search, Filters & Shopping Cart',
      'Login & Registration Interface',
    ],
  },
]

function EduCloudPreview() {
  return (
    <div className="relative flex min-h-[320px] items-center justify-center overflow-hidden bg-[#0c1018] p-6">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,#172554_0%,transparent_75%)]" />

      <div className="relative w-full max-w-[480px] rounded-xl border border-white/10 bg-[#10151f] shadow-2xl transition-transform duration-700 group-hover:scale-105">
        <div className="flex items-center gap-2 border-b border-white/10 px-4 py-3">
          <span className="h-2 w-2 rounded-full bg-red-500" />
          <span className="h-2 w-2 rounded-full bg-yellow-500" />
          <span className="h-2 w-2 rounded-full bg-green-500" />

          <span className="ml-3 truncate font-mono text-[10px] text-zinc-500">
            educloud-iota.vercel.app
          </span>
        </div>

        <div className="p-5">
          <div className="mb-5 flex items-center gap-3">
            <div className="rounded-xl bg-blue-500/15 p-3">
              <Cloud className="h-7 w-7 text-blue-400" />
            </div>

            <div>
              <h3 className="text-xl font-bold text-white">
                EduCloud
              </h3>
              <p className="text-xs text-zinc-400">
                Learn without limits.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-2">
            {[
              { icon: GraduationCap, label: 'Students' },
              { icon: Users, label: 'Teachers' },
              { icon: ShieldCheck, label: 'Admin' },
            ].map(({ icon: Icon, label }) => (
              <div
                key={label}
                className="rounded-lg border border-white/5 bg-white/5 p-3 text-center"
              >
                <Icon className="mx-auto mb-2 h-5 w-5 text-blue-400" />
                <span className="text-[10px] text-zinc-300">
                  {label}
                </span>
              </div>
            ))}
          </div>

          <div className="mt-4 flex items-center gap-3 rounded-lg border border-blue-500/10 bg-blue-500/5 p-3">
            <Award className="h-6 w-6 text-blue-400" />
            <div>
              <p className="text-xs font-medium text-white">
                Digital Certificates
              </p>
              <p className="text-[10px] text-zinc-500">
                Learn. Complete. Achieve.
              </p>
            </div>
          </div>
        </div>
      </div>

      <span className="absolute bottom-3 right-4 font-mono text-[9px] tracking-widest text-zinc-500">
        CONCEPT PREVIEW
      </span>
    </div>
  )
}

function SecurityPreview() {
  return (
    <div className="relative flex min-h-[320px] items-center justify-center overflow-hidden bg-[#0b100e] p-6">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,#064e3b_0%,transparent_70%)] opacity-40" />

      <div className="relative w-full max-w-[360px] rounded-2xl border border-emerald-500/20 bg-[#101714] p-6 shadow-2xl transition-transform duration-700 group-hover:scale-105">
        <div className="mb-5 flex items-center gap-3">
          <div className="rounded-xl bg-emerald-500/10 p-3">
            <LockKeyhole className="h-7 w-7 text-emerald-400" />
          </div>

          <div>
            <h3 className="font-bold text-white">
              Secure Vault
            </h3>
            <p className="font-mono text-[10px] text-emerald-400">
              PASSWORD MANAGEMENT
            </p>
          </div>
        </div>

        {['Email Account', 'GitHub Account', 'Personal Account'].map(
          (label) => (
            <div
              key={label}
              className="mb-3 flex items-center gap-3 rounded-lg border border-white/5 bg-white/5 p-3"
            >
              <ShieldCheck className="h-5 w-5 text-emerald-400" />

              <div>
                <p className="text-xs text-zinc-300">
                  {label}
                </p>
                <p className="tracking-widest text-zinc-500">
                  ••••••••
                </p>
              </div>
            </div>
          )
        )}
      </div>

      <span className="absolute bottom-3 right-4 font-mono text-[9px] tracking-widest text-zinc-500">
        CONCEPT PREVIEW
      </span>
    </div>
  )
}

function TasteInPreview() {
  return (
    <div className="relative flex min-h-[320px] items-center justify-center overflow-hidden bg-[#20150d] p-6">
      <div className="relative w-full max-w-[480px] overflow-hidden rounded-xl border border-orange-500/20 bg-[#17110d] shadow-2xl transition-transform duration-700 group-hover:scale-105">
        <div className="flex items-center gap-2 px-4 py-3 text-sm font-bold text-orange-400">
          <UtensilsCrossed className="h-5 w-5" /> TasteIn
        </div>
        <img src="/projects/tastein.webp" alt="TasteIn food discovery homepage" className="block h-auto w-full" />
      </div>
      <span className="absolute bottom-3 right-4 font-mono text-[9px] tracking-widest text-zinc-400">ACTUAL PROJECT PREVIEW</span>
    </div>
  )
}

export function Projects() {
  return (
    <section
      id="projects"
      className="relative scroll-mt-28 overflow-hidden bg-[#090909] py-24 sm:py-32"
    >
      <div className="absolute left-0 top-1/3 h-[400px] w-[400px] rounded-full bg-orange-600/5 blur-[150px]" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">

        {/* Section heading */}

        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-14"
        >
          <div className="mb-5 flex items-center gap-3">
            <span className="h-px w-10 bg-orange-500" />

            <span className="font-mono text-xs tracking-[0.3em] text-orange-400">
              SELECTED WORK
            </span>
          </div>

          <h2 className="text-4xl font-black tracking-tight text-white sm:text-6xl">
            Built with
            <span className="block bg-gradient-to-r from-orange-300 via-orange-500 to-red-600 bg-clip-text text-transparent">
              Purpose.
            </span>
          </h2>

          <p className="mt-5 max-w-xl leading-relaxed text-zinc-400">
            Exploring the intersection of software development,
            cybersecurity, and cloud computing through practical
            projects.
          </p>
        </motion.div>

        {/* Project cards */}

        <div className="grid gap-7 lg:grid-cols-2">
          {projects.map((project, index) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.6,
                delay: index * 0.15,
              }}
              className={`group flex h-full flex-col overflow-hidden rounded-3xl border border-white/10 bg-[#111111] transition-all duration-500 hover:-translate-y-2 hover:border-orange-500/40 hover:shadow-[0_15px_60px_rgba(255,100,0,0.08)] ${project.featured ? "lg:col-span-2 lg:grid lg:grid-cols-2" : ""}`}
            >
              <div className={`relative ${project.featured ? "lg:flex lg:[&>div:first-child]:w-full" : ""}`}>
                {project.id === '01' ? (
                  <EduCloudPreview />
                ) : (
                  project.id === '02' ? <SecurityPreview /> : <TasteInPreview />
                )}

                <div className="absolute left-4 top-4 rounded-full border border-white/10 bg-black/70 px-3 py-1.5 font-mono text-xs text-white backdrop-blur-md">
                  PROJECT / {project.id}
                </div>

                {project.liveUrl && (
                  <div className="absolute right-4 top-4 flex items-center gap-2 rounded-full border border-green-500/20 bg-black/70 px-3 py-1.5 text-[10px] text-green-400">
                    <span className="h-2 w-2 animate-pulse rounded-full bg-green-500" />
                    LIVE PROJECT
                  </div>
                )}
              </div>

              <div className="flex flex-1 flex-col p-6 sm:p-8">
                <p className="mb-3 font-mono text-[10px] tracking-[0.2em] text-orange-400">
                  {project.category}
                </p>

                <h3 className="text-2xl font-bold text-white sm:text-3xl">
                  {project.title}
                </h3>

                <p className="mt-1 text-sm text-zinc-500">
                  {project.subtitle}
                </p>

                <p className="mt-5 text-sm leading-relaxed text-zinc-400">
                  {project.description}
                </p>

                <div className="mt-6 grid gap-3 sm:grid-cols-2">
                  {project.features.map((feature) => (
                    <div
                      key={feature}
                      className="flex items-center gap-2 text-xs text-zinc-300"
                    >
                      <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-orange-500" />
                      {feature}
                    </div>
                  ))}
                </div>

                <div className={project.techStack.length ? "mt-6 flex flex-wrap gap-2" : "hidden"}>
                  {project.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1.5 text-xs text-zinc-400 transition-colors hover:border-orange-500/30 hover:text-orange-400"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="mt-auto pt-8">
                  <div className="flex flex-wrap gap-3 border-t border-white/10 pt-6">

                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-xl bg-orange-500 px-5 py-3 text-sm font-bold text-black transition-colors hover:bg-orange-400"
                      >
                        <Globe className="h-4 w-4" />
                        Live Demo
                        <ArrowUpRight className="h-4 w-4" />
                      </a>
                    )}

                    {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-xl border border-white/10 px-5 py-3 text-sm text-white transition-colors hover:border-orange-500/40 hover:text-orange-400"
                    >
                      <Github className="h-4 w-4" />
                      GitHub Profile
                      <ArrowUpRight className="h-4 w-4" />
                    </a>
                    )}

                  </div>
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Bottom information */}

        <div className="mt-12 flex flex-wrap items-center justify-center gap-8 text-sm text-zinc-500">
          <div className="flex items-center gap-2">
            <Code2 className="h-4 w-4 text-orange-500" />
            Full-Stack Development
          </div>

          <div className="flex items-center gap-2">
            <Database className="h-4 w-4 text-orange-500" />
            Cloud Technologies
          </div>

          <div className="flex items-center gap-2">
            <ShieldCheck className="h-4 w-4 text-orange-500" />
            Cybersecurity
          </div>
        </div>
      </div>
    </section>
  )
}
