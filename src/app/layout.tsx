import type { Metadata } from "next"
import { Inter } from "next/font/google"
import "./globals.css"
import { ThemeProvider } from "@/components/theme-provider"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"

const inter = Inter({ 
  subsets: ["latin"],
  variable: "--font-inter",
})

export const metadata: Metadata = {
  title: {
    default: "JC Tao - Software Engineer & Builder",
    template: "%s | JC Tao"
  },
  description: "Software Engineer passionate about building innovative solutions and sharing knowledge through code and writing.",
  keywords: ["software engineer", "developer", "react", "typescript", "next.js"],
  authors: [{ name: "JC Tao" }],
  creator: "JC Tao",
  metadataBase: new URL("https://jctao.dev"),
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://jctao.dev",
    title: "JC Tao - Software Engineer & Builder",
    description: "Software Engineer passionate about building innovative solutions and sharing knowledge through code and writing.",
    siteName: "JC Tao",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "JC Tao - Software Engineer & Builder",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "JC Tao - Software Engineer & Builder",
    description: "Software Engineer passionate about building innovative solutions and sharing knowledge through code and writing.",
    images: ["/og-image.png"],
    creator: "@jctao",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.variable}>
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange
        >
          <div className="flex min-h-screen flex-col">
            <Navigation />
            <main className="flex-1">{children}</main>
            <Footer />
          </div>
        </ThemeProvider>
      </body>
    </html>
  )
}