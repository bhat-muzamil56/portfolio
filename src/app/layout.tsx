import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";
import { ThemeProvider } from "next-themes";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Muzamil Arshid | Cybersecurity & AI Portfolio",
  description:
    "B.Tech CSE student specializing in cybersecurity, AI, and Python development. Seeking internship and full-time opportunities in IT and cybersecurity.",
  keywords: [
    "Muzamil Arshid",
    "Cybersecurity",
    "AI",
    "Python Developer",
    "Ethical Hacking",
    "Portfolio",
    "Full-Stack Developer",
    "Wireshark",
    "Nmap",
    "Next.js",
  ],
  authors: [{ name: "Muzamil Arshid" }],
  creator: "Muzamil Arshid",
  openGraph: {
    type: "website",
    locale: "en_US",
    title: "Muzamil Arshid | Cybersecurity & AI Portfolio",
    description:
      "B.Tech CSE student specializing in cybersecurity, AI, and Python development. Seeking internship and full-time opportunities.",
    siteName: "Muzamil Arshid Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Muzamil Arshid | Cybersecurity & AI Portfolio",
    description:
      "B.Tech CSE student specializing in cybersecurity, AI, and Python development.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-background text-foreground`}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange
        >
          {children}
          <Toaster />
        </ThemeProvider>
      </body>
    </html>
  );
}
