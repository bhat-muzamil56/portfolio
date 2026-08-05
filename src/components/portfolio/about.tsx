'use client'

import { motion } from 'framer-motion'
import { Code2, Palette, Zap, Users } from 'lucide-react'
import { Card, CardContent } from '@/components/ui/card'

const highlights = [
  {
    icon: Code2,
    title: 'Clean Code',
    description: 'I write maintainable, well-structured code that scales.',
  },
  {
    icon: Palette,
    title: 'Design Focused',
    description: 'Every pixel matters. I craft interfaces that look and feel great.',
  },
  {
    icon: Zap,
    title: 'Performance',
    description: 'Optimized for speed — because every millisecond counts.',
  },
  {
    icon: Users,
    title: 'User Centric',
    description: 'Built with real users in mind, tested with real feedback.',
  },
]

export function About() {
  return (
    <section id="about" className="py-24 sm:py-32">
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
            About{' '}
            <span className="text-primary">Me</span>
          </h2>
          <div className="w-16 h-1 bg-primary rounded-full" />
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="space-y-5"
          >
            <p className="text-lg text-muted-foreground leading-relaxed">
              I&apos;m a passionate Full-Stack Developer with over 7 years of experience
              building web applications that make a difference. My journey started
              with curiosity about how the web works, and it has evolved into a
              career I truly love.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              I specialize in the React ecosystem — Next.js, TypeScript, and
              Node.js — but I&apos;m always exploring new technologies and pushing
              the boundaries of what&apos;s possible on the web. I believe great
              software comes from a deep understanding of both the technical and
              human sides of development.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              When I&apos;m not coding, you can find me contributing to open-source
              projects, writing technical blog posts, or exploring the latest
              in AI and machine learning. I&apos;m a strong advocate for
              accessibility, performance, and developer experience.
            </p>

            <div className="grid grid-cols-3 gap-4 pt-4">
              {[
                { number: '7+', label: 'Years Exp.' },
                { number: '50+', label: 'Projects' },
                { number: '30+', label: 'Happy Clients' },
              ].map((stat) => (
                <div key={stat.label} className="text-center p-4 rounded-xl bg-accent/50">
                  <div className="text-2xl font-bold text-primary">{stat.number}</div>
                  <div className="text-xs text-muted-foreground mt-1">{stat.label}</div>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="grid sm:grid-cols-2 gap-4"
          >
            {highlights.map((item) => (
              <Card
                key={item.title}
                className="group hover:border-primary/30 transition-all duration-300 hover:shadow-lg hover:shadow-primary/5"
              >
                <CardContent className="p-6">
                  <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                    <item.icon className="w-5 h-5 text-primary" />
                  </div>
                  <h3 className="font-semibold mb-2">{item.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {item.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
