# JC Tao - Portfolio Website

A modern portfolio website built with Next.js 15, featuring a clean design and seamless user experience.

## Features

- **Modern Stack**: Next.js 15 with App Router, TypeScript, and Tailwind CSS
- **Dark/Light Mode**: System preference with manual toggle
- **MDX Blog**: Blog posts written in MDX with frontmatter support
- **Responsive Design**: Mobile-first approach with modern aesthetics
- **SEO Optimized**: Proper metadata and Open Graph tags

## Tech Stack

- Next.js 15 (App Router)
- TypeScript
- Tailwind CSS v4
- shadcn/ui components
- MDX for blog posts
- next-themes for dark mode

## Getting Started

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build
```

Open [http://localhost:3000](http://localhost:3000) to view the site.

## Project Structure

```
├── src/
│   ├── app/           # App Router pages
│   ├── components/    # Reusable components
│   └── lib/          # Utilities and helpers
├── content/
│   ├── blog/         # MDX blog posts
│   └── projects/     # Project data
└── public/           # Static assets
```

## Content Management

- **Blog Posts**: Add MDX files to `content/blog/`
- **Projects**: Update JSON files in `content/projects/`
- **Styling**: Customize themes in `tailwind.config.ts`

## License

© 2026 JC Tao. All rights reserved.