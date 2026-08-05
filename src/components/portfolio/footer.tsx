'client'

import { Terminal, Heart, Github, Linkedin, Twitter } from 'lucide-react'
import { Separator } from '@/components/ui/separator'

export function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="border-t border-border bg-accent/20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid sm:grid-cols-3 gap-8 items-center">
          {/* Logo */}
          <div>
            <a
              href="#"
              className="flex items-center gap-2 text-lg font-bold tracking-tight"
            >
              <Terminal className="w-5 h-5 text-primary" />
              <span>
                <span className="text-primary">{'<'}</span>
                Muzamil
                <span className="text-primary">{' />'}</span>
              </span>
            </a>
            <p className="text-sm text-muted-foreground mt-2">
              Building the web, one pixel at a time.
            </p>
          </div>

          {/* Quick Links */}
          <div className="flex flex-wrap justify-center gap-6 text-sm">
            <a
              href="#about"
              className="text-muted-foreground hover:text-primary transition-colors"
            >
              About
            </a>
            <a
              href="#projects"
              className="text-muted-foreground hover:text-primary transition-colors"
            >
              Projects
            </a>
            <a
              href="#contact"
              className="text-muted-foreground hover:text-primary transition-colors"
            >
              Contact
            </a>
          </div>

          {/* Social Links */}
          <div className="flex justify-end gap-3">
            {[
              { icon: Github, href: 'https://github.com/bhat-muzamil56', label: 'GitHub' },
              { icon: Linkedin, href: 'https://linkedin.com', label: 'LinkedIn' },
              { icon: Twitter, href: 'https://twitter.com', label: 'Twitter' },
            ].map(({ icon: Icon, href, label }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-md text-muted-foreground hover:text-primary hover:bg-accent transition-all"
                aria-label={label}
              >
                <Icon className="w-4 h-4" />
              </a>
            ))}
          </div>
        </div>

        <Separator className="my-8" />

        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-muted-foreground">
          <p>
            &copy; {currentYear} MUZAMIL ARSHID. All rights reserved.
          </p>
          <p className="flex items-center gap-1">
            Built with <Heart className="w-3.5 h-3.5 text-primary fill-primary" /> using Next.js & Tailwind CSS
          </p>
        </div>
      </div>
    </footer>
  )
}