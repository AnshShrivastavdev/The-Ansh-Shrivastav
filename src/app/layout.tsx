import type { Metadata } from "next"
import "./globals.css"

const FONT_STYLESHEET =
  "https://fonts.googleapis.com/css2?family=Anton&family=Inter+Tight:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;600&display=swap"

export const metadata: Metadata = {
  title:
    "Ansh Shrivastav — Software Developer | ML Integration | VLSI Enthusiast",
  description:
    "Portfolio of Ansh Shrivastav — an Electrical Engineering student at JEC Jabalpur passionate about hardware systems, modern software applications, ML integration, and VLSI / RTL design (Verilog HDL).",
  keywords: [
    "Ansh Shrivastav",
    "Software Developer",
    "Web Developer",
    "Full-Stack Developer",
    "ML Integration",
    "AI/ML Integration",
    "React",
    "TypeScript",
    "Python",
    "Flask",
    "FastAPI",
    "VLSI",
    "RTL Design",
    "Verilog HDL",
    "NIELIT",
    "Jabalpur Engineering College",
  ],
  openGraph: {
    title: "Ansh Shrivastav — Software Developer | ML Integration | VLSI Enthusiast",
    description:
      "An Electrical Engineering student working across hardware systems, modern software applications, ML integration, and RTL design using Verilog HDL.",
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
