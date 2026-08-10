# Muzamil Arshid - Portfolio

A modern, responsive portfolio website built with Next.js, TypeScript, Tailwind CSS, and shadcn/ui.

## Requirements

- **Node.js** 18.17 or later
- **npm** 9+ (comes with Node.js)
- **VS Code** (recommended)

## Quick Start

```bash
# 1. Install dependencies
npm install

# 2. Set up the database (creates SQLite database)
npm run db:setup

# 3. Start the development server
npm run dev

# 4. Open in your browser
# http://localhost:3000
```

## All Commands

| Command              | Description                          |
| -------------------- | ------------------------------------ |
| `npm install`        | Install all dependencies             |
| `npm run dev`        | Start development server (port 3000) |
| `npm run build`      | Create production build              |
| `npm start`          | Start production server              |
| `npm run lint`       | Run ESLint                           |
| `npm run db:setup`   | Create / update database tables      |
| `npm run db:seed`    | Seed database with sample data       |
| `npm run db:reset`   | Reset database (deletes all data)    |

## Project Structure

```
.
├── public/                  # Static assets (resume, logo, favicon)
├── prisma/
│   └── schema.prisma         # Database schema
├── src/
│   ├── app/
│   │   ├── api/               # API routes (contact form, visitor stats)
│   │   └── page.tsx           # Main page (assembles all sections)
│   └── components/
│       └── portfolio/          # All portfolio section components
└── .env                    # Environment variables (not committed)
└── .env.example            # Example env file
└── package.json
└── next.config.ts
└── tailwind.config.ts
└── tsconfig.json
```

## How to Customize

### Resume

Place your resume PDF at:

```
public/resume.pdf
```

The "Download Resume" button already links to `/resume.pdf`.

### GitHub URL

File: `src/components/portfolio/hero.tsx`

Search for `github.com/bhat-muzamil56` and replace with your GitHub URL.

Also update in `src/components/portfolio/contact.tsx` and `src/components/portfolio/footer.tsx`.

### LinkedIn URL

File: `src/components/portfolio/hero.tsx`

Search for `href: '#'` near the LinkedIn entry and replace with your LinkedIn profile URL.

Also update in `src/components/portfolio/contact.tsx` (search for `[LinkedIn Profile URL]`).

### Email

File: `src/components/portfolio/contact.tsx`

Search for `inanbhat56@gmail.com` and replace with your email.

Also update in `src/components/portfolio/footer.tsx` if you add an email link there.

### Phone Number

File: `src/components/portfolio/contact.tsx`

Search for `+91 6005887024` and replace with your phone number.

### Projects

File: `src/components/portfolio/projects.tsx`

Edit the `projects` array at the top of the file. Each project supports:

```typescript
{
  id: 'proj-1',
  title: 'Project Name',
  description: 'Project description...',
  techStack: ['Next.js', 'React', 'TypeScript'],
  githubUrl: 'https://github.com/...',
  liveUrl: 'https://...',       // leave empty string '' if no live demo
  featured: true,              // true shows "Featured" badge
}
```

### Education

File: `src/components/portfolio/education.tsx`

Edit the `educationEntries` array. Each entry supports:

- `degree` - Degree title
- `institution` - College/university name
- `duration` - e.g. "2024 - 2028"
- `cgpa` - e.g. "8.5" (or `null` to hide)
- `coursework` - Array of course names
- `highlights` - Array of achievement strings

### Certifications

File: `src/components/portfolio/certifications.tsx`

Edit the `certifications` array. Each entry supports:

- `name` - Certification name
- `issuer` - Issuing organization
- `date` - e.g. "January 2025"
- `credentialId` - Credential/certificate ID
- `certificateUrl` - Link to verify (use `#` as placeholder)

### Skills

File: `src/components/portfolio/skills.tsx`

Edit the `skillCategories` array. Each category has a title, icon, color, and array of skills with names and emoji icons.

### Achievements

File: `src/components/portfolio/achievements.tsx`

Edit the `achievements` array at the top.

### Languages

File: `src/components/portfolio/languages.tsx`

Edit the `languages` array at the top.

### About Section

File: `src/components/portfolio/about.tsx`

Edit the bio paragraphs and `highlights` array.

### Navbar Links

File: `src/components/portfolio/navbar.tsx`

Edit the `navLinks` array to add, remove, or reorder navigation items.

## Technology

- **Framework:** Next.js 16 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS 4 + shadcn/ui
- **Animations:** Framer Motion
- **Database:** SQLite + Prisma ORM (for contact form)
- **Forms:** React Hook Form + Zod validation
- **Theme:** Dark/Light mode via next-themes

## Environment Variables

Copy `.env.example` to `.env`:

```bash
cp .env.example .env
```

The only variable is `DATABASE_URL` which points to a local SQLite file. No API keys or secrets are required.

## Files to Add Manually

| File                  | Where to Put It     |
| --------------------- | ------------------- |
| Your resume PDF       | `public/resume.pdf` |
| Your profile photo    | Edit hero section   |

## Deployment

This project uses `output: "standalone"` in Next.js config, making it compatible with Vercel, Railway, and any Node.js hosting provider.

For Vercel: just connect your GitHub repo and deploy. Set the `DATABASE_URL` environment variable if you want the contact form to work.
