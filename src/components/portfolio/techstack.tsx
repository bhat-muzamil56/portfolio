'use client'

import { motion } from 'framer-motion'
import { Card, CardContent } from '@/components/ui/card'
import {
  Layout,
  Server,
  Database,
  Shield,
} from 'lucide-react'

const techStack = [
  {
    category: 'Frontend',
    icon: Layout,
    items: ['HTML5', 'CSS3', 'JavaScript', 'TypeScript', 'Tailwind CSS', 'Next.js', 'React'],
  },
  {
    category: 'Backend',
    icon: Server,
    items: ['Python', 'Flask', 'Node.js', 'Prisma'],
  },
  {
    category: 'Database',
    icon: Database,
    items: ['SQL', 'SQLite', 'PostgreSQL'],
  },
  {
    category: 'Cybersecurity',
    icon: Shield,
    items: ['Kali Linux', 'Wireshark', 'Nmap', 'Vulnerability Assessment'],
  },
]

export function TechStack() {
  return (
    <section id="techstack" className="py-24 sm:py-32">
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
            Tech{' '}
            <span className="text-primary">Stack</span>
          </h2>
          <div className="w-16 h-1 bg-primary rounded-full" />
          <p className="text-muted-foreground mt-4 max-w-xl">
            The technologies, tools, and platforms I work with across frontend,
            backend, database, and cybersecurity.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {techStack.map((group, gi) => (
            <motion.div
              key={group.category}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.4, delay: gi * 0.1 }}
            >
              <Card className="h-full hover:border-primary/30 transition-all duration-300 hover:shadow-lg hover:shadow-primary/5">
                <CardContent className="p-6">
                  <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                    <group.icon className="w-5 h-5 text-primary" />
                  </div>
                  <h3 className="text-lg font-semibold mb-5">{group.category}</h3>
                  <ul className="space-y-3">
                    {group.items.map((item) => (
                      <li
                        key={item}
                        className="flex items-center gap-2 text-sm text-muted-foreground"
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-primary shrink-0" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
