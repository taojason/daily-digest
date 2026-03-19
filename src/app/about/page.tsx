import { Github, Linkedin, Mail, Twitter } from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { buttonVariants } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "About",
  description: "Learn more about JC Tao, his background, skills, and experience in software engineering.",
}

const skills = {
  "Languages": ["TypeScript", "JavaScript", "Python", "Java", "Go"],
  "Frontend": ["React", "Next.js", "Vue.js", "Tailwind CSS", "HTML/CSS"],
  "Backend": ["Node.js", "Express", "FastAPI", "PostgreSQL", "MongoDB"],
  "Cloud & Tools": ["AWS", "Docker", "Git", "Jenkins", "Terraform"],
}

const experience = [
  {
    company: "Amazon",
    role: "Senior Software Engineer",
    period: "2020 - Present",
    team: "Amazon Music",
    description: "Leading development of music discovery and recommendation features, building scalable backend services that serve millions of users daily."
  },
  {
    company: "Amazon",
    role: "Software Engineer II",
    period: "2017 - 2020",
    team: "Alexa Shopping",
    description: "Developed voice commerce experiences for Alexa, working on natural language processing and order management systems."
  },
  {
    company: "Amazon",
    role: "Software Engineer",
    period: "2015 - 2017",
    team: "Amazon Pay",
    description: "Built payment processing systems and merchant-facing APIs, focusing on security and fraud prevention."
  }
]

export default function AboutPage() {
  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="max-w-4xl">
        <div className="mb-12">
          <h1 className="text-4xl font-bold tracking-tight mb-4">About Me</h1>
          <p className="text-xl text-muted-foreground">
            Software Engineer with a passion for building innovative solutions
          </p>
        </div>

        {/* Bio Section */}
        <section className="mb-16">
          <div className="prose prose-lg dark:prose-invert max-w-none">
            <p>
              Hello! I'm JC, a Senior Software Engineer at Amazon with over 8 years of experience 
              building scalable web applications and distributed systems. I'm passionate about 
              creating clean, efficient code and solving complex technical challenges.
            </p>
            <p>
              Currently, I work on Amazon Music, where I lead the development of music discovery 
              and recommendation features that help millions of users find their next favorite song. 
              My work spans from machine learning algorithms to user-facing web applications.
            </p>
            <p>
              When I'm not coding at work, I enjoy building side projects that explore new technologies 
              and solve interesting problems. I believe in continuous learning and love sharing my 
              knowledge through writing and open source contributions.
            </p>
            <p>
              Outside of tech, I'm an avid hiker, coffee enthusiast, and enjoy exploring the Pacific 
              Northwest with my family. I also volunteer as a coding mentor for underrepresented 
              groups in tech.
            </p>
          </div>
        </section>

        {/* Skills Section */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold tracking-tight mb-8">Skills & Technologies</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {Object.entries(skills).map(([category, skillList]) => (
              <Card key={category}>
                <CardHeader>
                  <CardTitle className="text-lg">{category}</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-2">
                    {skillList.map((skill) => (
                      <span
                        key={skill}
                        className="px-3 py-1 text-sm bg-secondary rounded-full"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Experience Section */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold tracking-tight mb-8">Experience</h2>
          <div className="space-y-6">
            {experience.map((exp, index) => (
              <Card key={index}>
                <CardHeader>
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
                    <div>
                      <CardTitle className="text-xl">{exp.role}</CardTitle>
                      <CardDescription className="text-base font-medium">
                        {exp.company} • {exp.team}
                      </CardDescription>
                    </div>
                    <span className="text-sm text-muted-foreground mt-2 sm:mt-0">
                      {exp.period}
                    </span>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground leading-relaxed">
                    {exp.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Contact Section */}
        <section>
          <h2 className="text-3xl font-bold tracking-tight mb-8">Let's Connect</h2>
          <Card>
            <CardHeader>
              <CardTitle>Get in Touch</CardTitle>
              <CardDescription>
                I'm always interested in hearing about new opportunities and interesting projects.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex flex-col sm:flex-row gap-4">
                <a href="mailto:hello@jctao.dev" className={cn(buttonVariants())}>
                  <Mail className="h-4 w-4 mr-2" />
                  Email Me
                </a>
                <a
                  href="https://linkedin.com/in/jctao"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={cn(buttonVariants({ variant: "outline" }))}
                >
                  <Linkedin className="h-4 w-4 mr-2" />
                  LinkedIn
                </a>
                <a
                  href="https://github.com/jctao"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={cn(buttonVariants({ variant: "outline" }))}
                >
                  <Github className="h-4 w-4 mr-2" />
                  GitHub
                </a>
                <a
                  href="https://twitter.com/jctao"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={cn(buttonVariants({ variant: "outline" }))}
                >
                  <Twitter className="h-4 w-4 mr-2" />
                  Twitter
                </a>
              </div>
            </CardContent>
          </Card>
        </section>
      </div>
    </div>
  )
}