import Link from "next/link"
import { ArrowRight, Github, ExternalLink } from "lucide-react"
import { buttonVariants } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { getFeaturedProjects } from "@/lib/projects"

export default function HomePage() {
  const featuredProjects = getFeaturedProjects()

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="py-24 px-4 sm:px-6 lg:px-8">
        <div className="container mx-auto max-w-4xl text-center">
          <h1 className="text-4xl sm:text-6xl font-bold tracking-tight">
            JC Tao
          </h1>
          <p className="mt-6 text-xl text-muted-foreground">
            Software Engineer & Builder
          </p>
          <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
            I build innovative software solutions, explore cutting-edge technologies, 
            and share my journey through code and writing. Currently crafting experiences 
            at Amazon Music while working on exciting side projects.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/projects" className={cn(buttonVariants({ size: "lg" }))}>
              View My Work
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
            <Link href="/about" className={cn(buttonVariants({ variant: "outline", size: "lg" }))}>
              About Me
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Projects */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-muted/50">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold tracking-tight">Featured Projects</h2>
            <p className="mt-4 text-lg text-muted-foreground">
              A selection of my recent work
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            {featuredProjects.map((project) => (
              <Card key={project.id} className="group hover:shadow-lg transition-shadow">
                <CardHeader>
                  <CardTitle className="flex items-center justify-between">
                    {project.title}
                    <div className="flex space-x-2 opacity-0 group-hover:opacity-100 transition-opacity">
                      {project.github && (
                        <a
                          href={project.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-muted-foreground hover:text-foreground"
                        >
                          <Github className="h-4 w-4" />
                        </a>
                      )}
                      {project.link && (
                        <a
                          href={project.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-muted-foreground hover:text-foreground"
                        >
                          <ExternalLink className="h-4 w-4" />
                        </a>
                      )}
                    </div>
                  </CardTitle>
                  <CardDescription>{project.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-2">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="px-2 py-1 text-xs bg-secondary rounded-md"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
          
          <div className="text-center">
            <Link href="/projects" className={cn(buttonVariants({ variant: "outline" }))}>
              View All Projects
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Recent Blog Posts */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="container mx-auto max-w-4xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold tracking-tight">Latest Posts</h2>
            <p className="mt-4 text-lg text-muted-foreground">
              Thoughts on code, technology, and building things
            </p>
          </div>
          
          <div className="space-y-6 mb-8">
            <article className="border-l-4 border-primary pl-6">
              <h3 className="text-xl font-semibold">
                <Link href="/blog/building-scalable-react-components" className="hover:text-primary transition-colors">
                  Building Scalable React Components
                </Link>
              </h3>
              <p className="text-muted-foreground mt-2">
                A deep dive into patterns and practices for creating maintainable React components that scale with your application.
              </p>
              <time className="text-sm text-muted-foreground">January 15, 2026</time>
            </article>
          </div>
          
          <div className="text-center">
            <Link href="/blog" className={cn(buttonVariants({ variant: "outline" }))}>
              Read All Posts
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
