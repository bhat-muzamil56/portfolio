import { PrismaClient } from '@prisma/client'

const db = new PrismaClient()

async function main() {
  // Skills from CV
  const skills = [
    { name: 'Wireshark', level: 72, category: 'Tools', order: 1 },
    { name: 'Nmap', level: 70, category: 'Tools', order: 2 },
    { name: 'Vulnerability Assessment', level: 74, category: 'AI & Security', order: 3 },
    { name: 'Flask', level: 73, category: 'Languages', order: 4 },
    { name: 'SQL', level: 75, category: 'Languages', order: 5 },
    { name: 'Python', level: 85, category: 'Languages', order: 6 },
    { name: 'Linux (Kali / Ubuntu)', level: 80, category: 'Tools', order: 7 },
    { name: 'Gen AI / LLMs', level: 78, category: 'AI & Security', order: 8 },
    { name: 'Cybersecurity Fundamentals', level: 82, category: 'AI & Security', order: 9 },
    { name: 'Ethical Hacking', level: 76, category: 'AI & Security', order: 10 },
    { name: 'API Integration (AI)', level: 77, category: 'AI & Security', order: 11 },
    { name: 'Cloud Deployment (Replit)', level: 68, category: 'Tools', order: 12 },
    { name: 'Incident Response', level: 65, category: 'AI & Security', order: 13 },
  ]

  for (const skill of skills) {
    await db.skill.upsert({
      where: { id: `skill-${skill.order}` },
      update: skill,
      create: { id: `skill-${skill.order}`, ...skill },
    })
  }

  // Projects from CV
  const projects = [
    {
      id: 'proj-1',
      title: 'AI Powered Education Assistant',
      description: 'Built an AI-powered education application that integrates AI APIs to solve real-world learning problems. Gained hands-on experience in front-end and back-end development, team collaboration, debugging, and deploying AI-driven features for an intuitive user experience.',
      techStack: 'Python, AI APIs, Web Development, Cloud Deployment',
      featured: true,
      order: 1,
    },
    {
      id: 'proj-2',
      title: 'Secure Password Manager',
      description: 'Developed a secure password manager applying cryptography, secure authentication, and authorization techniques. Implemented secure coding practices and web security principles to protect sensitive user data with robust encryption.',
      techStack: 'Python, Cryptography, Web Security, SQL, Authentication',
      featured: true,
      order: 2,
    },
  ]

  for (const project of projects) {
    await db.project.upsert({
      where: { id: project.id },
      update: project,
      create: project,
    })
  }

  // Education & Internships as Experiences
  const experiences = [
    {
      id: 'exp-1',
      role: 'B.Tech in Computer Science & Engineering',
      company: 'Nehru Institute of Engineering and Technology, Coimbatore',
      description: 'Currently pursuing undergraduate degree at Anna University. Focused on computer science fundamentals, cybersecurity, AI, and software development. CGPA: 6.9.',
      startDate: '2024',
      endDate: null,
      order: 1,
    },
    {
      id: 'exp-2',
      role: 'Cyber Security & Ethical Hacking Intern',
      company: 'CODTECH IT SOLUTIONS PVT. LTD. (Online)',
      description: 'Completed a one-month internship covering core cybersecurity fundamentals, ethical hacking phases and methodologies, network scanning and reconnaissance, vulnerability assessment, basic exploitation, and professional reporting. Enhanced both technical and professional development.',
      startDate: '2024',
      endDate: '2024',
      order: 2,
    },
    {
      id: 'exp-3',
      role: 'Diploma in Engineering',
      company: 'Government Polytechnic College, Srinagar',
      description: 'Completed diploma under the Board of Technical Education, Jammu & Kashmir. Gained strong foundational knowledge in computer science and engineering principles. Scored 68.45%.',
      startDate: '2020',
      endDate: '2023',
      order: 3,
    },
    {
      id: 'exp-4',
      role: 'Secondary Education (10th)',
      company: 'Darul Uloom Islamia High School, Panzgam',
      description: 'Completed secondary schooling under J&K State Board of School Education (JKBOSE). Scored 71%.',
      startDate: '2018',
      endDate: '2019',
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

  // Clean up old sample data
  await db.project.deleteMany({ where: { id: { notIn: projects.map(p => p.id) } } })
  await db.skill.deleteMany({ where: { id: { notIn: skills.map(s => `skill-${s.order}`) } } })
  await db.experience.deleteMany({ where: { id: { notIn: experiences.map(e => e.id) } } })

  console.log('Database seeded successfully with CV data!')
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await db.$disconnect()
  })
