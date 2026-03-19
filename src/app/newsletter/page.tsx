import { Mail } from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Newsletter",
  description: "Subscribe to JC Tao's newsletter for insights on software engineering, technology, and building products.",
}

export default function NewsletterPage() {
  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="max-w-2xl mx-auto text-center">
        <div className="mb-12">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 mb-6">
            <Mail className="h-8 w-8 text-primary" />
          </div>
          <h1 className="text-4xl font-bold tracking-tight mb-4">Newsletter</h1>
          <p className="text-xl text-muted-foreground">
            Occasional dispatches on software engineering, side projects, and things I find interesting.
          </p>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Subscribe</CardTitle>
            <CardDescription>
              No spam. Unsubscribe anytime.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form className="flex flex-col sm:flex-row gap-3">
              <input
                type="email"
                placeholder="your@email.com"
                className="flex-1 h-10 px-4 rounded-md border border-input bg-background text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                required
              />
              <button
                type="submit"
                className="h-10 px-6 rounded-md bg-primary text-primary-foreground text-sm font-medium hover:bg-primary/90 transition-colors"
              >
                Subscribe
              </button>
            </form>
            <p className="text-xs text-muted-foreground mt-4">
              Resend integration coming soon. For now, this is a placeholder.
            </p>
          </CardContent>
        </Card>

        <div className="mt-16">
          <h2 className="text-2xl font-bold tracking-tight mb-6">Past Issues</h2>
          <p className="text-muted-foreground">
            No issues yet — stay tuned for the first one!
          </p>
        </div>
      </div>
    </div>
  )
}
