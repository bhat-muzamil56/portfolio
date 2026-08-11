'use client'

import { motion } from 'framer-motion'
import { Shield, Brain, Code2, GraduationCap } from 'lucide-react'
import { Card, CardContent } from '@/components/ui/card'

const highlights = [
  {
    icon: Shield,
    title: 'Cybersecurity',
    description: 'Skilled in ethical hacking, vulnerability assessment, network scanning with Wireshark & Nmap, and incident response methodologies.',
  },
  {
    icon: Brain,
    title: 'AI & Gen AI',
    description: 'Hands-on experience integrating AI APIs, building AI-powered applications, and leveraging generative AI for real-world solutions.',
  },
  {
    icon: Code2,
    title: 'Python Development',
    description: 'Strong Python fundamentals with experience in data structures, API integration, secure coding practices, and backend development with Flask.',
  },
  {
    icon: GraduationCap,
    title: 'Continuous Learner',
    description: 'Pursuing B.Tech CSE with multiple certifications from Intel, Deloitte, TATA, and University of Maryland in cybersecurity & AI.',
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
              I&apos;m Muzamil Arshid, a B.Tech Computer Science & Engineering student at
              Nehru Institute of Engineering and Technology, Coimbatore (Anna University).
              My passion lies at the intersection of cybersecurity, artificial intelligence,
              and software development.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              I have hands-on experience with tools like Wireshark and Nmap for security
              testing, and I&apos;ve built projects including an AI-powered education assistant
              and a secure password manager. I completed a cybersecurity internship at
              CODTECH IT Solutions where I learned ethical hacking methodologies, network
              scanning, and vulnerability assessment.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              I hold multiple certifications from organizations like Intel, Deloitte, TATA,
              and the University of Maryland, covering topics from ethical hacking to AI
              for entrepreneurship. I&apos;m always eager to learn, grow, and take on new
              challenges in the IT and cybersecurity domain.
            </p>

            <div className="grid grid-cols-3 gap-4 pt-4">
              {[
                { number: '6+', label: 'Certifications' },
                { number: '2', label: 'Projects' },
                { number: '1', label: 'Internship' },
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
