import type { Metadata } from "next"
import "./globals.css"

const FONT_STYLESHEET =
  "https://fonts.googleapis.com/css2?family=Anton&family=Inter+Tight:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;600&display=swap"

export const metadata: Metadata = {
  title:
    "Ansh Shrivastav — Web Developer | AI/ML Integration | VLSI & Semiconductor Electronics",
  description:
    "Portfolio of Ansh Shrivastav — Web Developer building modern full-stack web applications with AI/ML integration, supported by an Electrical Engineering background in VLSI and semiconductor electronics at Jabalpur Engineering College (JEC), Jabalpur.",
  keywords: [
    "Ansh Shrivastav",
    "Web Developer",
    "Full-Stack Developer",
    "AI/ML Integration",
    "React",
    "TypeScript",
    "Python",
    "Flask",
    "FastAPI",
    "VLSI",
    "RTL Design",
    "NIELIT",
    "Jabalpur Engineering College",
  ],
  openGraph: {
    title: "Ansh Shrivastav — Web Developer & AI/ML Integration",
    description:
      "Building Digital Experiences with Code & Intelligence. Web development, full-stack systems, AI/ML integration, and VLSI fundamentals.",
    type: "website",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var t=localStorage.getItem("theme");if(t==="light"){document.documentElement.classList.remove("dark");document.documentElement.classList.add("light");}}catch(e){}})();`,
          }}
        />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link rel="stylesheet" href={FONT_STYLESHEET} />
      </head>
      <body className="min-h-screen antialiased">{children}</body>
    </html>
  )
}
