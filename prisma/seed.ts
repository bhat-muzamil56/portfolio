import { PrismaClient } from '@prisma/client'

const db = new PrismaClient()

async function main() {
  // Skills
  const skills = [
    { name: 'React / Next.js', level: 92, category: 'Frontend', order: 1 },
    { name: 'TypeScript', level: 90, category: 'Frontend', order: 2 },
    { name: 'Tailwind CSS', level: 88, category: 'Frontend', order: 3 },
    { name: 'Node.js', level: 85, category: 'Backend', order: 4 },
    { name: 'Python', level: 80, category: 'Backend', order: 5 },
    { name: 'PostgreSQL', level: 78, category: 'Backend', order: 6 },
    { name: 'Docker', level: 75, category: 'Tools', order: 7 },
    { name: 'Git / GitHub', level: 90, category: 'Tools', order: 8 },
    { name: 'Figma', level: 70, category: 'Tools', order: 9 },
    { name: 'GraphQL', level: 72, category: 'Backend', order: 10 },
    { name: 'Prisma ORM', level: 82, category: 'Backend', order: 11 },
    { name: 'Framer Motion', level: 76, category: 'Frontend', order: 12 },
  ]

  for (const skill of skills) {
    await db.skill.upsert({
      where: { id: `skill-${skill.order}` },
      update: skill,
      create: { id: `skill-${skill.order}`, ...skill },
    })
  }

  // Projects
  const projects = [
    {
      id: 'proj-1',
      title: 'E-Commerce Platform',
      description: 'A full-stack e-commerce platform built with Next.js, Stripe, and PostgreSQL. Features include product search, cart management, user authentication, and order tracking with real-time updates.',
      techStack: 'Next.js, TypeScript, Stripe, PostgreSQL, Prisma, Tailwind CSS',
      liveUrl: 'https://example.com',
      githubUrl: 'https://github.com',
      featured: true,
      order: 1,
    },
    {
      id: 'proj-2',
      title: 'AI Chat Application',
      description: 'Real-time chat application powered by AI with natural language processing. Supports multiple conversation threads, code highlighting, and markdown rendering.',
      techStack: 'React, Node.js, Socket.io, OpenAI API, MongoDB',
      liveUrl: 'https://example.com',
      githubUrl: 'https://github.com',
      featured: true,
      order: 2,
    },
    {
      id: 'proj-3',
      title: 'Task Management Dashboard',
      description: 'A Kanban-style task management tool with drag-and-drop, real-time collaboration, and analytics. Built with a focus on performance and accessibility.',
      techStack: 'Next.js, TypeScript, DnD Kit, Prisma, SQLite',
      githubUrl: 'https://github.com',
      featured: true,
      order: 3,
    },
    {
      id: 'proj-4',
      title: 'Weather Forecast App',
      description: 'A sleek weather application with location-based forecasts, interactive maps, and 7-day predictions. Features animated weather icons and a clean minimal interface.',
      techStack: 'React, TypeScript, OpenWeather API, Leaflet',
      liveUrl: 'https://example.com',
      githubUrl: 'https://github.com',
      featured: false,
      order: 4,
    },
    {
      id: 'proj-5',
      title: 'Portfolio CMS',
      description: 'A headless CMS built specifically for developer portfolios. Supports markdown, code snippets, project showcases, and blog posts with SEO optimization.',
      techStack: 'Next.js, Prisma, SQLite, MDX, Tailwind CSS',
      githubUrl: 'https://github.com',
      featured: false,
      order: 5,
    },
    {
      id: 'proj-6',
      title: 'Real-Time Analytics Dashboard',
      description: 'A comprehensive analytics dashboard with real-time data visualization, custom charts, and exportable reports. Supports WebSocket streaming for live updates.',
      techStack: 'React, D3.js, Node.js, WebSocket, PostgreSQL',
      liveUrl: 'https://example.com',
      githubUrl: 'https://github.com',
      featured: false,
      order: 6,
    },
  ]

  for (const project of projects) {
    await db.project.upsert({
      where: { id: project.id },
      update: project,
      create: project,
    })
  }

  // Experiences
  const experiences = [
    {
      id: 'exp-1',
      role: 'Senior Full-Stack Developer',
      company: 'TechCorp Inc.',
      description: 'Led a team of 5 developers building scalable web applications. Architected microservices with Node.js and designed responsive UIs with React. Improved application performance by 40% through code optimization and caching strategies.',
      startDate: 'Jan 2023',
      endDate: null,
      order: 1,
    },
    {
      id: 'exp-2',
      role: 'Full-Stack Developer',
      company: 'StartupXYZ',
      description: 'Developed and maintained multiple client-facing web applications using Next.js and TypeScript. Implemented CI/CD pipelines and automated testing, reducing deployment time by 60%. Collaborated with designers to deliver pixel-perfect interfaces.',
      startDate: 'Mar 2021',
      endDate: 'Dec 2022',
      order: 2,
    },
    {
      id: 'exp-3',
      role: 'Frontend Developer',
      company: 'Digital Agency Co.',
      description: 'Built responsive websites and web apps for 20+ clients across various industries. Introduced component-driven development with React and improved team workflows with Storybook documentation.',
      startDate: 'Jun 2019',
      endDate: 'Feb 2021',
      order: 3,
    },
    {
      id: 'exp-4',
      role: 'Junior Developer',
      company: 'WebDev Solutions',
      description: 'Started professional career building WordPress themes and custom plugins. Transitioned to React development and contributed to internal tooling. Gained strong foundations in web performance and accessibility.',
      startDate: 'Aug 2017',
      endDate: 'May 2019',
      order: 4,
    },
  ]

  for (const exp of experiences) {
    await db.experience.upsert({
      where: { id: exp.id },
      update: exp,
      create: exp,
    })
  }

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
