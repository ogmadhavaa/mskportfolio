# MSK Portfolio

A terminal-themed portfolio website for Madhava Sai Kolluri — Sr. Information Security Analyst & Cybersecurity GRC Professional.

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Blog**: MDX
- **Theme**: Terminal/hacker aesthetic (dark mode default)

## Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn

### Installation

```bash
# Navigate to project directory
cd msk-portfolio

# Install dependencies
npm install

# Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build for Production

```bash
npm run build
npm start
```

## Project Structure

```
msk-portfolio/
├── app/
│   ├── layout.tsx          # Root layout with metadata & fonts
│   ├── page.tsx            # Home page (hero, experience, skills, projects, contact)
│   ├── globals.css         # Global styles & Tailwind directives
│   ├── blog/
│   │   ├── page.tsx        # Blog listing page
│   │   └── [slug]/
│   │       └── page.tsx    # Individual blog post page
│   ├── jobs-intel/
│   │   └── page.tsx        # Job market intelligence dashboard
│   └── resume/
│       └── page.tsx        # Resume preview & download page
├── components/
│   ├── Navbar.tsx          # Navigation with theme toggle
│   ├── Footer.tsx          # Site footer
│   ├── TypeWriter.tsx      # Typed text animation effect
│   ├── MatrixRain.tsx      # Matrix rain background effect
│   ├── BootSequence.tsx    # System boot animation on load
│   ├── TerminalWindow.tsx  # Terminal-style card wrapper
│   ├── TimelineItem.tsx    # Experience timeline entry
│   ├── SkillCard.tsx       # Skills category card
│   ├── ProjectCard.tsx     # Project showcase card
│   ├── StatsCard.tsx       # Animated stats counter
│   ├── CertBadge.tsx       # Certification badge
│   ├── SectionHeader.tsx   # Section header with terminal styling
│   └── ContactForm.tsx     # Contact form component
├── content/
│   └── blog/               # MDX blog posts
│       ├── building-a-grc-program-from-scratch.mdx
│       └── zero-trust-in-healthcare-environments.mdx
├── lib/
│   ├── blog.ts             # Blog post utilities (reading MDX files)
│   └── data.ts             # Static data (experience, skills, projects, etc.)
├── public/                 # Static assets
├── package.json
├── tsconfig.json
├── tailwind.config.ts
├── next.config.mjs
├── postcss.config.js
└── mdx-components.tsx
```

## Pages

| Route | Description |
|-------|-------------|
| `/` | Home — hero, experience timeline, about, skills, projects, certifications, contact |
| `/blog` | Blog listing with category filters |
| `/blog/[slug]` | Individual blog post |
| `/jobs-intel` | US Job Market Intelligence dashboard with charts and sortable table |
| `/resume` | Resume preview and PDF download |

## Deployment

This project is ready for deployment on Vercel:

```bash
npx vercel
```

Or build and deploy to any Node.js hosting provider.

## Customization

- **Content**: Edit `lib/data.ts` to update experience, skills, projects, and certifications
- **Blog Posts**: Add `.mdx` files to `content/blog/` with frontmatter
- **Colors**: Modify terminal color values in `tailwind.config.ts`
- **Resume PDF**: Place your resume PDF at `public/resume.pdf`
