'use client'

import { motion } from 'framer-motion'
import { Card, CardContent } from '@/components/ui/card'
import {
  Code2,
  Globe,
  Cloud,
  Shield,
  Brain,
} from 'lucide-react'

type SkillItem = {
  name: string
  icon: string
}

type SkillCategory = {
  title: string
  icon: typeof Code2
  color: string
  skills: SkillItem[]
}

const skillCategories: SkillCategory[] = [
  {
    title: 'Programming',
    icon: Code2,
    color: 'text-blue-400',
    skills: [
      { name: 'Python', icon: '🐍' },
      { name: 'JavaScript', icon: '⚡' },
      { name: 'TypeScript', icon: '🖥️' },
      { name: 'SQL', icon: '🗂️' },
      { name: 'Flask', icon: '🪣' },
    ],
  },
  {
    title: 'Web Development',
    icon: Globe,
    color: 'text-cyan-400',
    skills: [
      { name: 'HTML', icon: '🌐' },
      { name: 'CSS', icon: '🎨' },
      { name: 'React', icon: '⚛️' },
      { name: 'Next.js', icon: '▲' },
    ],
  },
  {
    title: 'Cloud & Database',
    icon: Cloud,
    color: 'text-purple-400',
    skills: [
      { name: 'Cloud Computing', icon: '☁️' },
      { name: 'PostgreSQL', icon: '🐘' },
      { name: 'Prisma', icon: '◆' },
    ],
  },
  {
    title: 'Cybersecurity & Networking',
    icon: Shield,
    color: 'text-red-400',
    skills: [
      { name: 'Linux', icon: '🐧' },
      { name: 'Kali Linux', icon: '🛡️' },
      { name: 'Nmap', icon: '🔍' },
      { name: 'Wireshark', icon: '📡' },
      { name: 'Vulnerability Assessment', icon: '🛡️' },
    ],
  },
  {
    title: 'AI',
    icon: Brain,
    color: 'text-emerald-400',
    skills: [
      { name: 'AI APIs', icon: '🤖' },
      { name: 'Generative AI', icon: '🦠' },
      { name: 'AI Integration', icon: '🔗' },
    ],
  },
]

export function Skills() {
  return (
    <section id="skills" className="py-24 sm:py-32">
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
            My <span className="text-primary">Skills</span>
          </h2>
          <div className="w-16 h-1 bg-primary rounded-full" />
          <p className="text-muted-foreground mt-4 max-w-xl">
            Technologies and tools I work with across programming, web development,
            cloud, cybersecurity, and AI.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((category, ci) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.4, delay: ci * 0.08 }}
            >
              <Card className="h-full hover:border-primary/30 transition-all duration-300 hover:shadow-lg hover:shadow-primary/5 group">
                <CardContent className="p-6">
                  <div className="flex items-center gap-3 mb-5">
                    <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                      <category.icon className={`w-5 h-5 ${category.color}`} />
                    </div>
                    <h3 className="text-lg font-semibold">{category.title}</h3>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {category.skills.map((skill) => (
                      <span
                        key={skill.name}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-accent text-sm text-muted-foreground hover:bg-primary/10 hover:text-primary transition-colors duration-200"
                      >
                        <span>{skill.icon}</span>
                        {skill.name}
                      </span>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
