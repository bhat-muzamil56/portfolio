'use client'

import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { GraduationCap, Briefcase, Award } from 'lucide-react'

type Experience = {
  id: string
  role: string
  company: string
  description: string
  startDate: string
  endDate: string | null
  order: number
}

const certifications = [
  'Introduction to Cybersecurity Essentials',
  'Ethical Hacking Principles',
  'Python Data Structures',
  'Cybersecurity for Everyone (University of Maryland)',
  'AI for Entrepreneurship (Intel)',
  'AI for All (Intel)',
  'Cyber Simulation (Deloitte)',
  'Cybersecurity Analyst (TATA)',
]

export function Experience() {
  const [experiences, setExperiences] = useState<Experience[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch('/api/experiences')
      .then((res) => res.json())
      .then((data) => {
        setExperiences(data)
        setLoading(false)
      })
      .catch(() => setLoading(false))
  }, [])

  return (
    <section id="experience" className="py-24 sm:py-32 bg-accent/30">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.5 }}
          className="mb-16"
        >
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            Education &{' '}
            <span className="text-primary">Experience</span>
          </h2>
          <div className="w-16 h-1 bg-primary rounded-full" />
        </motion.div>

        {loading ? (
          <div className="space-y-8">
            {[...Array(3)].map((_, i) => (
              <div key={i} className="h-32 bg-muted animate-pulse rounded-xl" />
            ))}
          </div>
        ) : (
          <div className="relative">
            {/* Timeline Line */}
            <div className="absolute left-[19px] sm:left-1/2 sm:-translate-x-px top-0 bottom-0 w-0.5 bg-border" />

            <div className="space-y-12">
              {experiences.map((exp, i) => {
                const isEdu = exp.company.includes('Institute') || exp.company.includes('College') || exp.company.includes('School')
                const Icon = isEdu ? GraduationCap : Briefcase
                return (
                  <motion.div
                    key={exp.id}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-50px' }}
                    transition={{ duration: 0.4, delay: i * 0.1 }}
                    className={`relative flex flex-col sm:flex-row gap-4 sm:gap-8 ${
                      i % 2 === 0 ? 'sm:flex-row' : 'sm:flex-row-reverse'
                    }`}
                  >
                    {/* Timeline Dot */}
                    <div className="absolute left-0 sm:left-1/2 sm:-translate-x-1/2 w-10 h-10 rounded-full bg-background border-2 border-primary flex items-center justify-center z-10">
                      <Icon className="w-4 h-4 text-primary" />
                    </div>

                    {/* Content Card */}
                    <div
                      className={`ml-14 sm:ml-0 sm:w-[calc(50%-2.5rem)] ${
                        i % 2 === 0 ? 'sm:pr-0 sm:text-right' : 'sm:pl-0'
                      }`}
                    >
                      <div className="bg-card border border-border rounded-xl p-6 hover:border-primary/30 transition-all duration-300 hover:shadow-lg hover:shadow-primary/5">
                        <div
                          className={`flex items-center gap-2 mb-2 text-xs text-muted-foreground ${
                            i % 2 === 0 ? 'sm:justify-end' : ''
                          }`}
                        >
                          <span>{exp.startDate}</span>
                          <span>-</span>
                          <span>{exp.endDate ?? 'Present'}</span>
                        </div>
                        <h3 className="text-lg font-semibold">{exp.role}</h3>
                        <p className="text-sm text-primary font-medium mb-3">
                          {exp.company}
                        </p>
                        <p
                          className={`text-sm text-muted-foreground leading-relaxed ${
                            i % 2 === 0 ? 'sm:text-left' : ''
                          }`}
                        >
                          {exp.description}
                        </p>
                      </div>
                    </div>
                  </motion.div>
                )
              })}
            </div>

            {/* Certifications */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="mt-20"
            >
              <div className="flex items-center gap-3 mb-8">
                <Award className="w-6 h-6 text-primary" />
                <h3 className="text-2xl font-bold">Certifications</h3>
              </div>
              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
                {certifications.map((cert, i) => (
                  <motion.div
                    key={cert}
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.3, delay: i * 0.05 }}
                    className="bg-card border border-border rounded-lg p-4 hover:border-primary/30 transition-all duration-200"
                  >
                    <div className="flex items-start gap-2">
                      <Award className="w-4 h-4 text-primary mt-0.5 shrink-0" />
                      <span className="text-sm text-muted-foreground leading-relaxed">
                        {cert}
                      </span>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        )}
      </div>
    </section>
  )
}
