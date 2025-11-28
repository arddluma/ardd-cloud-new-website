import type React from "react"
import type { Metadata } from "next"
import { Space_Mono, Space_Grotesk } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"

const spaceMono = Space_Mono({
  weight: ["400", "700"],
  subsets: ["latin"],
  variable: "--font-mono",
})

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-sans",
})

export const metadata: Metadata = {
  title: "Ardian | DevSecOps Engineer",
  description: "DevSecOps Engineer with 8+ years of experience. Specializing in Web3 security and infrastructure.",
  metadataBase: new URL("https://ardd.cloud"),
  openGraph: {
    title: "Ardian | DevSecOps Engineer",
    description: "DevSecOps Engineer with 8+ years of experience. Specializing in Web3 security and infrastructure.",
    type: "website",
    siteName: "ARDD.CLOUD",
  },
  twitter: {
    card: "summary_large_image",
    title: "Ardian | DevSecOps Engineer",
    description: "DevSecOps Engineer with 8+ years of experience. Specializing in Web3 security and infrastructure.",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="dark">
      <body className={`${spaceMono.variable} ${spaceGrotesk.variable} font-mono antialiased`}>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
