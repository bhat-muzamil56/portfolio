'use client'

import { motion } from 'framer-motion'
import { GraduationCap } from 'lucide-react'
import { Card, CardContent } from '@/components/ui/card'

const educationEntries = [
  {
    degree: "B.Tech in Computer Science & Engineering",
    institution: 'Nehru Institute of Engineering and Technology, Coimbatore (Anna University)',
    duration: '2023 – 2027 (Expected)',
    cgpa: null,
    coursework: [
      'Data Structures & Algorithms',
      'Database Management Systems',
      'Computer Networks',
      'Operating Systems',
      'Object-Oriented Programming',
      'Web Development',
    ],
    highlights: [
      'Specializing in cybersecurity and AI alongside core computer science curriculum',
      'Actively pursuing industry certifications in ethical hacking and artificial intelligence',
      'Built multiple projects applying full-stack development and security concepts',
    ],
  },
]

export function Education() {
  return (
    <section id="education" className="py-24 sm:py-32">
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
            My <span className="text-primary">Education</span>
          </h2>
          <div className="w-16 h-1 bg-primary rounded-full" />
          <p className="text-muted-foreground mt-4 max-w-xl">
            My academic journey and educational background in computer science
            and engineering.
          </p>
        </motion.div>

        <div className="max-w-3xl">
          <div className="relative">
            {/* Timeline Line */}
            <div className="absolute left-[19px] top-0 bottom-0 w-0.5 bg-border" />

            <div className="space-y-10">
              {educationEntries.map((entry, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-50px' }}
                  transition={{ duration: 0.4, delay: i * 0.1 }}
                  className="relative pl-12"
                >
                  {/* Timeline Dot */}
                  <div className="absolute left-0 top-1 w-10 h-10 rounded-full bg-background border-2 border-primary flex items-center justify-center z-10">
                    <GraduationCap className="w-4 h-4 text-primary" />
                  </div>

                  <Card className="hover:border-primary/30 transition-all duration-300 hover:shadow-lg hover:shadow-primary/5">
                    <CardContent className="p-6">
                      <h3 className="text-lg font-semibold mb-1">{entry.degree}</h3>
                      <p className="text-sm text-primary font-medium mb-2">
                        {entry.institution}
                      </p>
                      <p className="text-xs text-muted-foreground mb-4">
                        {entry.duration}
                      </p>
                      {entry.cgpa && (
                        <p className="text-sm text-muted-foreground mb-4">
                          <span className="font-medium text-foreground">CGPA:</span> {entry.cgpa}
                        </p>
                      )}
                      {entry.coursework.length > 0 && (
                        <div className="mb-4">
                          <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider mb-2">
                            Relevant Coursework
                          </p>
                          <div className="flex flex-wrap gap-2">
                            {entry.coursework.map((course) => (
                              <span
                                key={course}
                                className="px-2.5 py-1 rounded-md bg-accent text-xs text-muted-foreground"
                              >
                                {course}
                              </span>
                            ))}
                          </div>
                        </div>
                      )}
                      {entry.highlights.length > 0 && (
                        <ul className="space-y-1.5">
                          {entry.highlights.map((h) => (
                            <li
                              key={h}
                              className="text-sm text-muted-foreground flex items-start gap-2"
                            >
                              <span className="w-1.5 h-1.5 rounded-full bg-primary mt-1.5 shrink-0" />
                              {h}
                            </li>
                          ))}
                        </ul>
                      )}
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
