'use client'

import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { Progress } from '@/components/ui/progress'
import {
  Code2,
  Wrench,
  Shield,
} from 'lucide-react'
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from '@/components/ui/tabs'

const skillIcons: Record<string, string> = {
  'Python': '🐍',
  'Flask': '🌶️',
  'SQL': '🗄️',
  'Wireshark': '📡',
  'Nmap': '🔍',
  'Linux (Kali / Ubuntu)': '🐧',
  'Vulnerability Assessment': '🛡️',
  'Gen AI / LLMs': '🤖',
  'Cybersecurity Fundamentals': '🔐',
  'Ethical Hacking': '⚔️',
  'API Integration (AI)': '🤖',
  'Cloud Deployment (Replit)': '☁️',
  'Incident Response': '🚨',
}

type Skill = {
  id: string
  name: string
  level: number
  category: string
  order: number
}

const categoryConfig: Record<string, { icon: typeof Code2; label: string }> = {
  Languages: { icon: Code2, label: 'Languages' },
  'AI & Security': { icon: Shield, label: 'AI & Security' },
  Tools: { icon: Wrench, label: 'Tools' },
}

export function Skills() {
  const [skills, setSkills] = useState<Skill[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch('/api/skills')
      .then((res) => res.json())
      .then((data) => {
        setSkills(data)
        setLoading(false)
      })
      .catch(() => setLoading(false))
  }, [])

  const categories = [...new Set(skills.map((s) => s.category))]

  return (
    <section id="skills" className="py-24 sm:py-32 bg-accent/30">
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
            My{' '}
            <span className="text-primary">Skills</span>
          </h2>
          <div className="w-16 h-1 bg-primary rounded-full" />
          <p className="text-muted-foreground mt-4 max-w-xl">
            Technical skills I&apos;ve developed through my education, projects,
            internships, and self-learning. Always expanding my knowledge.
          </p>
        </motion.div>

        {loading ? (
          <div className="space-y-4">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="h-10 bg-muted animate-pulse rounded" />
            ))}
          </div>
        ) : (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <Tabs defaultValue={categories[0]} className="w-full">
              <TabsList className="mb-8">
                {categories.map((cat) => {
                  const config = categoryConfig[cat]
                  const Icon = config?.icon ?? Wrench
                  return (
                    <TabsTrigger
                      key={cat}
                      value={cat}
                      className="gap-2 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
                    >
                      <Icon className="w-4 h-4" />
                      <span className="hidden sm:inline">{cat}</span>
                    </TabsTrigger>
                  )
                })}
              </TabsList>

              {categories.map((cat) => (
                <TabsContent key={cat} value={cat} className="space-y-5">
                  {skills
                    .filter((s) => s.category === cat)
                    .map((skill, i) => (
                      <motion.div
                        key={skill.id}
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.3, delay: i * 0.05 }}
                        className="group"
                      >
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-sm font-medium group-hover:text-primary transition-colors">
                            <span className="mr-2">{skillIcons[skill.name] || '💻'}</span>
                            {skill.name}
                          </span>
                          <span className="text-xs text-muted-foreground font-mono">
                            {skill.level}%
                          </span>
                        </div>
                        <Progress
                          value={skill.level}
                          className="h-2 [&>div]:bg-primary"
                        />
                      </motion.div>
                    ))}
                </TabsContent>
              ))}
            </Tabs>
          </motion.div>
        )}
      </div>
    </section>
  )
}