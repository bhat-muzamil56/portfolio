'use client'

import { motion } from 'framer-motion'
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { ExternalLink, Github } from 'lucide-react'

type Project = {
  id: string
  title: string
  description: string
  techStack: string[]
  githubUrl: string
  liveUrl: string
  featured: boolean
}

const projects: Project[] = [
  {
    id: 'proj-1',
    title: 'Smart E-Learning Platform',
    description:
      'A cloud-based e-learning platform designed to support students, teachers, and administrators with course management, learning resources, assessments, results, certificates, and notifications.',
    techStack: ['Next.js', 'React', 'TypeScript', 'PostgreSQL', 'Prisma', 'Cloud Computing', 'AI APIs'],
    githubUrl: '#',
    liveUrl: '#',
    featured: true,
  },
  {
    id: 'proj-2',
    title: 'Project 2',
    description:
      'A brief description of the project will be added here. This is a placeholder card that can be easily edited later with real project details.',
    techStack: ['Python', 'React', 'Placeholder'],
    githubUrl: '#',
    liveUrl: '',
    featured: false,
  },
  {
    id: 'proj-3',
    title: 'Project 3',
    description:
      'A brief description of the project will be added here. This is a placeholder card that can be easily edited later with real project details.',
    techStack: ['Placeholder', 'Placeholder', 'Placeholder'],
    githubUrl: '#',
    liveUrl: '',
    featured: false,
  },
]

function ProjectCard({ project, index }: { project: Project; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.4, delay: index * 0.1 }}
    >
      <Card className="group h-full hover:border-primary/30 transition-all duration-300 hover:shadow-xl hover:shadow-primary/5 overflow-hidden hover:-translate-y-1">
        {/* Project Image / Preview Area */}
        <div className="relative h-48 bg-gradient-to-br from-primary/10 via-accent to-primary/5 overflow-hidden">
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-6xl font-bold text-primary/10 group-hover:text-primary/20 transition-colors duration-300">
              {String(index + 1).padStart(2, '0')}
            </div>
          </div>
          {project.featured && (
            <div className="absolute top-3 right-3">
              <Badge className="bg-primary text-primary-foreground text-xs">Featured</Badge>
            </div>
          )}
        </div>

        <CardHeader className="pb-3">
          <CardTitle className="text-xl group-hover:text-primary transition-colors duration-200">
            {project.title}
          </CardTitle>
        </CardHeader>

        <CardContent className="pb-4">
          <p className="text-sm text-muted-foreground leading-relaxed line-clamp-3">
            {project.description}
          </p>
          <div className="flex flex-wrap gap-1.5 mt-4">
            {project.techStack.map((tech) => (
              <Badge key={tech} variant="secondary" className="text-xs font-normal">
                {tech}
              </Badge>
            ))}
          </div>
        </CardContent>

        <CardFooter className="pt-0 gap-2">
          <Button variant="outline" size="sm" className="gap-1.5" asChild>
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              <Github className="w-3.5 h-3.5" />
              GitHub
            </a>
          </Button>
          {project.liveUrl && (
            <Button size="sm" className="gap-1.5" asChild>
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                <ExternalLink className="w-3.5 h-3.5" />
                Live Demo
              </a>
            </Button>
          )}
        </CardFooter>
      </Card>
    </motion.div>
  )
}

export function Projects() {
  return (
    <section id="projects" className="py-24 sm:py-32 bg-accent/30">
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
            My <span className="text-primary">Projects</span>
          </h2>
          <div className="w-16 h-1 bg-primary rounded-full" />
          <p className="text-muted-foreground mt-4 max-w-xl">
            A selection of projects that showcase my skills in full-stack development,
            AI, and cybersecurity.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, i) => (
            <ProjectCard key={project.id} project={project} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
