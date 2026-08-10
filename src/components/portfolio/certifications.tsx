'use client'

import { motion } from 'framer-motion'
import { Award, ExternalLink } from 'lucide-react'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'

type Certification = {
  name: string
  issuer: string
  date: string
  credentialId: string
  certificateUrl: string
}

const certifications: Certification[] = [
  {
    name: '[Certification Name]',
    issuer: '[Issuing Organization]',
    date: '[Month, Year]',
    credentialId: '[Credential ID]',
    certificateUrl: '#',
  },
  {
    name: '[Certification Name]',
    issuer: '[Issuing Organization]',
    date: '[Month, Year]',
    credentialId: '[Credential ID]',
    certificateUrl: '#',
  },
  {
    name: '[Certification Name]',
    issuer: '[Issuing Organization]',
    date: '[Month, Year]',
    credentialId: '[Credential ID]',
    certificateUrl: '#',
  },
]

export function Certifications() {
  return (
    <section id="certifications" className="py-24 sm:py-32 bg-accent/30">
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
            My <span className="text-primary">Certifications</span>
          </h2>
          <div className="w-16 h-1 bg-primary rounded-full" />
          <p className="text-muted-foreground mt-4 max-w-xl">
            Professional certifications that validate my knowledge in
            cybersecurity, AI, and software development.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {certifications.map((cert, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
            >
              <Card className="h-full hover:border-primary/30 transition-all duration-300 hover:shadow-lg hover:shadow-primary/5 group">
                <CardContent className="p-6 flex flex-col h-full">
                  <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                    <Award className="w-5 h-5 text-primary" />
                  </div>
                  <h3 className="font-semibold mb-1">{cert.name}</h3>
                  <p className="text-sm text-primary font-medium mb-2">{cert.issuer}</p>
                  <p className="text-xs text-muted-foreground mb-1">{cert.date}</p>
                  <p className="text-xs text-muted-foreground mb-4">
                    Credential ID: {cert.credentialId}
                  </p>
                  <div className="mt-auto">
                    <Button
                      variant="outline"
                      size="sm"
                      className="w-full gap-1.5"
                      asChild
                    >
                      <a
                        href={cert.certificateUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <ExternalLink className="w-3.5 h-3.5" />
                        View Certificate
                      </a>
                    </Button>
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
