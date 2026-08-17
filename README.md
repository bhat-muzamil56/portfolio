# Muzamil Arshid — Portfolio

A modern, responsive portfolio website built with Next.js 16, TypeScript, Tailwind CSS 4, and shadcn/ui. Features dark/light mode, smooth animations, and a working contact form.

## Tech Stack

- **Framework:** Next.js 16 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS 4 + shadcn/ui
- **Animations:** Framer Motion
- **Database:** SQLite + Prisma ORM (contact form only)
- **Forms:** React Hook Form + Zod
- **Theme:** Dark/Light mode via next-themes

## Requirements

- **Node.js** 18.17 or later
- **npm** 9+

## Quick Start

```bash
# 1. Clone the repository
git clone https://github.com/bhat-muzamil56/portfolio.git
cd portfolio

# 2. Install dependencies
npm install

# 3. Set up environment
cp .env.example .env

# 4. Initialize the database
mkdir -p prisma/db
npx prisma db push

# 5. Start the development server
npm run dev

# 6. Open http://localhost:3000
```

## All Commands

| Command | Description |
|---------|-------------|
| `npm install` | Install all dependencies |
| `npm run dev` | Start development server (port 3000) |
| `npm run build` | Create production build |
| `npm start` | Start production server |
| `npm run lint` | Run ESLint |

## Project Structure

```
.
├── public/
│   ├── logo.svg              # Site logo
│   ├── robots.txt            # Search engine rules
│   └── resume.pdf            # (add your resume here)
├── prisma/
│   ├── schema.prisma          # Database schema (contact messages)
│   └── seed.ts                # Database seed script
├── src/
│   ├── app/
│   │   ├── api/
│   │   │   └── contact/
│   │   │       └── route.ts   # Contact form API (POST)
│   │   ├── globals.css        # Global styles & theme
│   │   ├── layout.tsx         # Root layout (metadata, fonts, theme)
│   │   └── page.tsx           # Main page (all sections)
│   ├── components/
│   │   ├── portfolio/          # Portfolio section components
│   │   │   ├── navbar.tsx
│   │   │   ├── hero.tsx
│   │   │   ├── about.tsx
│   │   │   ├── skills.tsx
│   │   │   ├── techstack.tsx
│   │   │   ├── projects.tsx
│   │   │   ├── education.tsx
│   │   │   ├── certifications.tsx
│   │   │   ├── achievements.tsx
│   │   │   ├── languages.tsx
│   │   │   ├── contact.tsx
│   │   │   └── footer.tsx
│   │   └── ui/                 # shadcn/ui components
│   ├── hooks/
│   │   └── use-toast.ts       # Toast notification hook
│   └── lib/
│       ├── db.ts              # Prisma client singleton
│       └── utils.ts           # cn() utility
├── .env.example               # Environment variable template
├── .gitignore
├── components.json            # shadcn/ui config
├── eslint.config.mjs
├── next.config.ts
├── package.json
├── postcss.config.mjs
└── tsconfig.json
```

## Sections

1. **Hero** — Name, title, location, availability badge, CTA buttons, social links
2. **About** — Bio paragraphs, stats (certifications, projects, internship), highlight cards
3. **Skills** — 5 categorized skill cards with emoji badges
4. **Tech Stack** — Frontend, Backend, Database, Cybersecurity tool lists
5. **Projects** — Project cards with description, tech badges, GitHub/demo links
6. **Education** — Timeline with degree, institution, coursework, highlights
7. **Certifications** — Certification cards from Intel, Deloitte, TATA, etc.
8. **Achievements** — Key milestones and accomplishments
9. **Languages** — English, Hindi, Urdu, Kashmiri proficiency
10. **Contact** — Contact info, availability status, working contact form
11. **Footer** — Logo, quick links, social icons, copyright

## Customization

### Resume

Place your resume PDF at `public/resume.pdf`. The "Download Resume" button already links to `/resume.pdf`.

### Projects

Edit the `projects` array in `src/components/portfolio/projects.tsx`:

```typescript
{
  id: 'proj-1',
  title: 'Project Name',
  description: 'What it does...',
  techStack: ['Next.js', 'React', 'TypeScript'],
  githubUrl: 'https://github.com/...',
  liveUrl: 'https://...',  // leave '' if no live demo
  featured: true,          // shows "Featured" badge
}
```

### Education, Certifications, Skills, Achievements, Languages

Each section has a clearly labeled data array at the top of its component file. Edit the arrays directly — all fields are self-explanatory.

### Contact Info

- **Email/Phone/GitHub/Location:** `src/components/portfolio/contact.tsx`
- **Social links in hero:** `src/components/portfolio/hero.tsx`
- **Social links in footer:** `src/components/portfolio/footer.tsx`

### Navigation

Edit the `navLinks` array in `src/components/portfolio/navbar.tsx` to add, remove, or reorder items.

## Environment Variables

```bash
cp .env.example .env
```

Only one variable is needed — `DATABASE_URL` for the SQLite contact form. No API keys or secrets are required.

## Deployment

### Vercel (Recommended)

1. Push to GitHub
2. Import repo in [Vercel](https://vercel.com)
3. Set environment variable: `DATABASE_URL=file:./prisma/db/custom.db`
4. Deploy

> **Note:** SQLite works on Vercel but the database resets on each deployment. For persistent contact messages, consider switching to a hosted database (PostgreSQL/MySQL) via Prisma.

### Other Platforms

Any platform supporting Node.js works (Railway, Render, Fly.io, etc.). Make sure:

- `DATABASE_URL` environment variable is set
- The `prisma/db/` directory exists or the platform creates it
- Run `npx prisma db push` as a build step if needed

## License

This project is for personal portfolio use. Feel free to fork and adapt for your own portfolio.
