export interface Project {
  id: string
  title: string
  description: string
  technologies: string[]
  link?: string
  github?: string
  featured?: boolean
  image?: string
}

export const projects: Project[] = [
  {
    id: "ai-code-reviewer",
    title: "AI Code Reviewer",
    description: "An intelligent code review assistant that analyzes pull requests and provides actionable feedback using advanced language models.",
    technologies: ["TypeScript", "Next.js", "OpenAI", "GitHub API"],
    link: "https://ai-reviewer.dev",
    github: "https://github.com/jctao/ai-code-reviewer",
    featured: true
  },
  {
    id: "personal-finance-tracker",
    title: "Personal Finance Tracker",
    description: "A comprehensive financial management app with budget tracking, investment portfolio monitoring, and automated expense categorization.",
    technologies: ["React", "Node.js", "PostgreSQL", "Plaid API"],
    github: "https://github.com/jctao/finance-tracker",
    featured: true
  },
  {
    id: "music-discovery-engine",
    title: "Music Discovery Engine",
    description: "A machine learning-powered music recommendation system that analyzes listening patterns and discovers new artists based on user preferences.",
    technologies: ["Python", "TensorFlow", "Spotify API", "FastAPI"],
    github: "https://github.com/jctao/music-discovery",
    featured: false
  }
]

export function getFeaturedProjects(): Project[] {
  return projects.filter(project => project.featured)
}

export function getAllProjects(): Project[] {
  return projects
}