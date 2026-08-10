import { PrismaClient } from '@prisma/client'

const db = new PrismaClient()

async function main() {
  // Projects - Smart E-Learning Platform + placeholders
  const projects = [
    {
      id: 'proj-1',
      title: 'Smart E-Learning Platform',
      description: 'A cloud-based e-learning platform designed to support students, teachers, and administrators with course management, learning resources, assessments, results, certificates, and notifications.',
      techStack: 'Next.js, React, TypeScript, PostgreSQL, Prisma, Cloud Computing, AI APIs',
      githubUrl: '#',
      liveUrl: '#',
      featured: true,
      order: 1,
    },
    {
      id: 'proj-2',
      title: 'Project 2',
      description: 'A brief description of the project will be added here.',
      techStack: 'Python, React, Placeholder',
      githubUrl: '#',
      liveUrl: '',
      featured: false,
      order: 2,
    },
    {
      id: 'proj-3',
      title: 'Project 3',
      description: 'A brief description of the project will be added here.',
      techStack: 'Placeholder, Placeholder, Placeholder',
      githubUrl: '#',
      liveUrl: '',
      featured: false,
      order: 3,
    },
  ]

  for (const project of projects) {
    await db.project.upsert({
      where: { id: project.id },
      update: project,
      create: project,
    })
  }

  // Clean up old project data
  await db.project.deleteMany({
    where: { id: { notIn: projects.map((p) => p.id) } },
  })

  console.log('Database seeded successfully!')
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await db.$disconnect()
  })
