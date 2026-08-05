'use client'

import { motion } from 'framer-motion'
import {
  Award,
  Briefcase,
  FolderKanban,
  GraduationCap,
  Cpu,
} from 'lucide-react'

const achievements = [
  {
    icon: Award,
    title: '8+ Industry Certifications',
    description: 'From Intel, Deloitte, TATA, and University of Maryland in cybersecurity & AI.',
    stat: '8+',
    statLabel: 'Certs',
  },
  {
    icon: Briefcase,
    title: 'Cybersecurity Internship',
    description: 'Completed internship at CODTECH IT Solutions covering ethical hacking & network security.',
    stat: '1',
    statLabel: 'Internship',
  },
  {
    icon: FolderKanban,
    title: '2+ Real-World Projects',
    description: 'AI-powered education assistant and a secure password manager with crypto & auth.',
    stat: '2+',
    statLabel: 'Projects',
  },
  {
    icon: GraduationCap,
    title: 'B.Tech CSE Student',
    description: 'Pursuing Computer Science & Engineering at Nehru Institute, Anna University, Coimbatore.',
    stat: 'CSE',
    statLabel: 'B.Tech',
  },
  {
    icon: Cpu,
    title: 'AI & Cybersecurity Enthusiast',
    description: 'Passionate about ethical hacking, vulnerability assessment, Gen AI, and secure development.',
    stat: 'AI',
    statLabel: '& Sec',
  },
]

export function Achievements() {
  return (
    <section id="achievements" className="py-24 sm:py-32 bg-accent/30">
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
            Key{' '}
            <span className="text-primary">Achievements</span>
          </h2>
          <div className="w-16 h-1 bg-primary rounded-full" />
          <p className="text-muted-foreground mt-4 max-w-xl">
            Milestones that reflect my dedication to learning, building,
            and growing in the field of cybersecurity and technology.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {achievements.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
              className="bg-card border border-border rounded-xl p-6 hover:border-primary/30 transition-all duration-300 hover:shadow-lg hover:shadow-primary/5 group"
            >
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center shrink-0 group-hover:bg-primary/20 transition-colors">
                  <item.icon className="w-6 h-6 text-primary" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-3 mb-1">
                    <h3 className="font-semibold text-sm">{item.title}</h3>
                  </div>
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
