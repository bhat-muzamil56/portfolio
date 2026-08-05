'use client'

import { motion } from 'framer-motion'
import { Globe } from 'lucide-react'

const languages = [
  {
    name: 'English',
    level: 'Professional',
    description: 'Fluent in reading, writing, and speaking. Used as primary language in academic and professional communication.',
  },
  {
    name: 'Hindi',
    level: 'Professional',
    description: 'Proficient in spoken and written Hindi, widely used across India for daily and professional interactions.',
  },
  {
    name: 'Urdu',
    level: 'Native',
    description: 'Native language with deep cultural roots. Comfortable with formal and conversational Urdu.',
  },
  {
    name: 'Kashmiri',
    level: 'Native',
    description: 'Mother tongue from the Kashmir Valley. Fluent in everyday conversation and cultural context.',
  },
]

export function Languages() {
  return (
    <section id="languages" className="py-20 sm:py-24">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.5 }}
          className="mb-12"
        >
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            Languages{' '}
            <span className="text-primary">Known</span>
          </h2>
          <div className="w-16 h-1 bg-primary rounded-full" />
          <p className="text-muted-foreground mt-4 max-w-xl">
            Multilingual communicator with proficiency across four languages, enabling effective collaboration in diverse environments.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {languages.map((lang, i) => (
            <motion.div
              key={lang.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
              className="relative bg-card border border-border rounded-xl p-6 hover:border-primary/30 transition-all duration-300 hover:shadow-lg hover:shadow-primary/5 group text-center"
            >
              <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4 group-hover:bg-primary/20 transition-colors">
                <Globe className="w-6 h-6 text-primary" />
              </div>
              <h3 className="font-semibold text-lg mb-1">{lang.name}</h3>
              <span className={`inline-block text-xs font-medium px-3 py-1 rounded-full mb-3 ${
                lang.level === 'Native'
                  ? 'bg-primary/15 text-primary'
                  : 'bg-accent text-accent-foreground'
              }`}>
                {lang.level}
              </span>
              <p className="text-xs text-muted-foreground leading-relaxed">
                {lang.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
