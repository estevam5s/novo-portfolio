import type React from "react"
import type { Metadata } from "next"
import { Geist, Geist_Mono, Space_Grotesk } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import { ThemeProvider } from "@/components/theme-provider"
import "./globals.css"

// Configure fonts with proper options
const geist = Geist({
  subsets: ["latin"],
  variable: '--font-geist',
  display: 'swap',
})
const geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: '--font-geist-mono',
  display: 'swap',
})
const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: '--font-space-grotesk',
  display: 'swap',
})

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'https://eindev.ir'),
  title: {
    default: "Estevam — Laboratório Digital de Estevam Souza",
    template: "%s | Estevam",
  },
  description:
    "Um laboratório digital onde o código encontra a curiosidade. Experimentos, protótipos e artefatos de código aberto por Estevam Souza.",
  keywords: ["Engenharia de Software", "Desenvolvimento Web", "Next.js", "React", "TypeScript", "IA", "Machine Learning", "Programação de Sistemas", "Experimentos de Código"],
  authors: [{ name: "Estevam Souza", url: "https://github.com/estevamsouza" }],
  creator: "Estevam Souza",
  publisher: "Estevam Souza",
  generator: "v0.app",
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: "/",
    title: "Estevam — Laboratório Digital de Estevam Souza",
    description: "Um laboratório digital onde o código encontra a curiosidade. Experimentos, protótipos e artefatos de código aberto por Estevam Souza.",
    siteName: "Estevam",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Estevam — Laboratório Digital de Estevam Souza",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Estevam — Laboratório Digital de Estevam Souza",
    description: "Um laboratório digital onde o código encontra a curiosidade. Experimentos, protótipos e artefatos de código aberto.",
    creator: "@estevamsouza",
    images: ["/og-image.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  icons: {
    icon: [
      {
        url: "/icon-light-32x32.png",
        media: "(prefers-color-scheme: light)",
      },
      {
        url: "/icon-dark-32x32.png",
        media: "(prefers-color-scheme: dark)",
      },
      {
        url: "/icon.svg",
        type: "image/svg+xml",
      },
    ],
    apple: "/apple-icon.png",
  },
  manifest: "/site.webmanifest",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="pt-br" suppressHydrationWarning className={`${geist.variable} ${geistMono.variable} ${spaceGrotesk.variable}`}>
      <body className="font-sans antialiased">
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem={true} storageKey="theme-mode">
          {children}
        </ThemeProvider>
        <Analytics />
      </body>
    </html>
  )
}
