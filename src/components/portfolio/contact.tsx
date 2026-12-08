
'use client'

import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import {
  Mail,
  Phone,
  Github,
  MapPin,
  Send,
  CheckCircle2,
  Loader2,
  ArrowUpRight,
  Radio,
  Copy,
  Check,
  MessageCircle,
  Briefcase,
  Code2,
  Globe,
  ShieldCheck,
  Sparkles,
} from 'lucide-react'

import { useToast } from '@/hooks/use-toast'

const contactSchema = z.object({
  name: z.string().trim().min(2, 'Enter at least 2 characters').max(100),
  email: z.string().trim().email('Enter a valid email address'),
  subject: z.string().max(150).optional(),
  message: z.string().trim().min(10, 'Enter at least 10 characters').max(2000),
})

type ContactForm = z.infer<typeof contactSchema>

const contactMethods = [
  {
    icon: Mail,
    title: 'Email Address',
    value: 'inanbhat56@gmail.com',
    href: 'mailto:inanbhat56@gmail.com',
    color: '#fb923c',
    label: 'SEND AN EMAIL',
  },
  {
    icon: Phone,
    title: 'Phone Number',
    value: '+91 6005887024',
    href: 'tel:+916005887024',
    color: '#34d399',
    label: 'MAKE A CALL',
  },
  {
    icon: Github,
    title: 'GitHub Profile',
    value: 'bhat-muzamil56',
    href: 'https://github.com/bhat-muzamil56',
    color: '#a78bfa',
    label: 'EXPLORE MY CODE',
  },
  {
    icon: MapPin,
    title: 'Location',
    value: 'Pulwama, J&K, India',
    href: '',
    color: '#60a5fa',
    label: 'BASED IN INDIA',
  },
]

const opportunities = [
  {
    icon: Briefcase,
    label: 'Internship',
  },
  {
    icon: Code2,
    label: 'Project Collaboration',
  },
  {
    icon: MessageCircle,
    label: 'General Enquiry',
  },
]

const inputClass =
  'w-full rounded-xl border border-white/10 bg-[#090909] px-4 py-3.5 text-sm text-white outline-none transition-all placeholder:text-zinc-600 focus:border-orange-500/60 focus:ring-2 focus:ring-orange-500/10'

export function Contact() {
  const [submitted, setSubmitted] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [copied, setCopied] = useState(false)
  const [selected, setSelected] = useState('')

  const { toast } = useToast()

  const form = useForm<ContactForm>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      name: '',
      email: '',
      subject: '',
      message: '',
    },
  })

  const message = form.watch('message') || ''
  const errors = form.formState.errors

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(
        'inanbhat56@gmail.com'
      )

      setCopied(true)

      window.setTimeout(() => {
        setCopied(false)
      }, 2000)

    } catch {
      toast({
        title: 'Unable to copy',
        description: 'Please copy the email address manually.',
        variant: 'destructive',
      })
    }
  }

  async function onSubmit(data: ContactForm) {
    setSubmitting(true)

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
      })

      if (!response.ok) {
        throw new Error('Message submission failed')
      }

      setSubmitted(true)

      toast({
        title: 'Message submitted!',
        description: 'Thank you for reaching out.',
      })

    } catch {
      toast({
        title: 'Unable to submit message',
        description:
          'Please try again or contact me directly by email.',
        variant: 'destructive',
      })

    } finally {
      setSubmitting(false)
    }
  }

  return (
    <section
      id="contact"
      className="relative isolate scroll-mt-32 overflow-hidden bg-[#090909] py-24 sm:py-32"
    >

      <style>{`
        @keyframes contactOrbit {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }

        @keyframes contactFloat {
          0%, 100% {
            transform: translateY(0) rotate(-3deg);
          }
          50% {
            transform: translateY(-12px) rotate(3deg);
          }
        }

        @keyframes contactSignal {
          0% {
            transform: scale(0.7);
            opacity: 0.7;
          }
          100% {
            transform: scale(1.6);
            opacity: 0;
          }
        }

        @keyframes contactReveal {
          from {
            opacity: 0;
            transform: translateY(12px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .contact-orbit {
          animation: contactOrbit 20s linear infinite;
        }

        .contact-float {
          animation: contactFloat 5s ease-in-out infinite;
        }

        .contact-signal {
          animation: contactSignal 3s ease-out infinite;
        }

        .contact-reveal {
          animation: contactReveal 0.4s ease-out both;
        }

        @media (prefers-reduced-motion: reduce) {
          .contact-orbit,
          .contact-float,
          .contact-signal,
          .contact-reveal {
            animation: none !important;
          }
        }
      `}</style>

      {/* Ambient lighting */}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-40 top-20 -z-10 h-[500px] w-[500px] rounded-full bg-orange-500/[0.05] blur-[150px]"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 bottom-0 -z-10 h-[500px] w-[500px] rounded-full bg-purple-500/[0.04] blur-[150px]"
      />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">

        {/* Section heading */}

        <div className="mb-12">

          <div className="mb-5 flex items-center gap-3">

            <span className="h-px w-10 bg-orange-500" />

            <span className="font-mono text-xs tracking-[0.25em] text-orange-400">
              CONTACT & COLLABORATION
            </span>

          </div>

          <h2 className="text-4xl font-black tracking-tight text-white sm:text-6xl lg:text-7xl">

            Let's Build

            <span className="block bg-gradient-to-r from-orange-300 via-orange-500 to-red-600 bg-clip-text text-transparent">
              Something Great.
            </span>

          </h2>

          <p className="mt-5 max-w-2xl text-sm leading-relaxed text-zinc-400 sm:text-base">
            Have an exciting project, an internship
            opportunity or simply want to connect?
            I would love to hear from you.
          </p>

        </div>

        {/* Communication dashboard */}

        <div className="grid items-start gap-6 lg:grid-cols-5">

          {/* Left contact panel */}

          <div className="space-y-5 lg:col-span-2">

            <div className="overflow-hidden rounded-3xl border border-orange-500/20 bg-gradient-to-br from-[#201309] via-[#111111] to-[#090909]">

              <div className="flex items-center justify-between border-b border-white/10 px-5 py-4">

                <div className="flex items-center gap-2">

                  <Radio className="h-4 w-4 text-orange-400" />

                  <span className="font-mono text-[10px] tracking-widest text-zinc-400">
                    COMMUNICATION HUB
                  </span>

                </div>

                <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400 shadow-[0_0_12px_#34d399] motion-reduce:animate-none" />

              </div>

              {/* Animated communication visual */}

              <div className="relative flex h-[290px] items-center justify-center overflow-hidden">

                <div
                  aria-hidden="true"
                  className="absolute inset-0 opacity-30"
                  style={{
                    backgroundImage: `
                      linear-gradient(#ffffff08 1px, transparent 1px),
                      linear-gradient(90deg, #ffffff08 1px, transparent 1px)
                    `,
                    backgroundSize: '25px 25px',
                  }}
                />

                <div className="absolute h-40 w-40 rounded-full bg-orange-500/15 blur-[60px]" />

                <div className="contact-signal absolute h-40 w-40 rounded-full border border-orange-500/30" />

                <div
                  className="contact-signal absolute h-40 w-40 rounded-full border border-orange-500/20"
                  style={{ animationDelay: '1.5s' }}
                />

                <div className="contact-orbit absolute h-56 w-56 rounded-full border border-dashed border-orange-500/30">

                  <span className="absolute left-1/2 top-0 h-2.5 w-2.5 rounded-full bg-orange-400 shadow-[0_0_15px_#fb923c]" />

                  <span className="absolute bottom-0 left-1/2 h-2 w-2 rounded-full bg-orange-400" />

                </div>

                <div className="absolute h-44 w-44 rounded-full border border-orange-500/15" />

                <div className="contact-float relative flex h-28 w-28 items-center justify-center rounded-[30px] border border-orange-400/40 bg-gradient-to-br from-[#593114] to-[#15100c] shadow-[0_20px_45px_#00000090,0_0_40px_#f9731620]">

                  <Mail
                    className="h-14 w-14 text-orange-300"
                    strokeWidth={1.4}
                    style={{
                      filter: 'drop-shadow(0 0 12px #fb923c70)',
                    }}
                  />

                </div>

                <Sparkles className="absolute right-[15%] top-[20%] h-5 w-5 text-orange-300" />

                <Globe className="absolute bottom-[20%] left-[12%] h-5 w-5 text-orange-500/50" />

                <p className="absolute bottom-5 font-mono text-[9px] tracking-[0.25em] text-zinc-500">
                  READY TO CONNECT
                </p>

              </div>

              {/* Availability status */}

              <div className="border-t border-white/10 p-6">

                <div className="flex items-center gap-3">

                  <div className="relative flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-emerald-500/20 bg-emerald-500/10">

                    <span className="absolute h-3 w-3 animate-ping rounded-full bg-emerald-400/50 motion-reduce:animate-none" />

                    <span className="relative h-2.5 w-2.5 rounded-full bg-emerald-400" />

                  </div>

                  <div>

                    <p className="font-mono text-[10px] tracking-widest text-emerald-400">
                      CURRENT STATUS
                    </p>

                    <p className="mt-1 text-sm font-semibold text-white">
                      Open to Internship Opportunities
                    </p>

                  </div>

                </div>

              </div>

            </div>

            {/* Contact methods */}

            {contactMethods.map((method) => {

              const Icon = method.icon

              return (

                <div
                  key={method.title}
                  onMouseMove={(event) => {

                    const rect =
                      event.currentTarget.getBoundingClientRect()

                    event.currentTarget.style.setProperty(
                      '--mx',
                      `${event.clientX - rect.left}px`
                    )

                    event.currentTarget.style.setProperty(
                      '--my',
                      `${event.clientY - rect.top}px`
                    )

                  }}
                  className="group relative overflow-hidden rounded-2xl border border-white/10 bg-[#111111] p-5 transition-colors hover:border-orange-500/30"
                >

                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 opacity-0 transition-opacity group-hover:opacity-100"
                    style={{
                      background: `radial-gradient(200px circle at var(--mx, 50%) var(--my, 50%), ${method.color}18, transparent 75%)`,
                    }}
                  />

                  <div className="relative flex items-center gap-4">

                    <div
                      className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border"
                      style={{
                        color: method.color,
                        borderColor: `${method.color}30`,
                        backgroundColor: `${method.color}10`,
                      }}
                    >

                      <Icon className="h-5 w-5" />

                    </div>

                    <div className="min-w-0 flex-1">

                      <p
                        className="font-mono text-[9px] tracking-widest"
                        style={{ color: method.color }}
                      >
                        {method.label}
                      </p>

                      <h3 className="mt-1 text-xs text-zinc-500">
                        {method.title}
                      </h3>

                      {method.href ? (

                        <a
                          href={method.href}
                          target={
                            method.href.startsWith('https')
                              ? '_blank'
                              : undefined
                          }
                          rel={
                            method.href.startsWith('https')
                              ? 'noopener noreferrer'
                              : undefined
                          }
                          className="mt-1 block break-all text-sm font-semibold text-white transition-colors hover:text-orange-400"
                        >
                          {method.value}
                        </a>

                      ) : (

                        <p className="mt-1 text-sm font-semibold text-white">
                          {method.value}
                        </p>

                      )}

                    </div>

                    {method.title === 'Email Address' ? (

                      <button
                        type="button"
                        onClick={copyEmail}
                        aria-label="Copy email address"
                        title="Copy email address"
                        className="rounded-lg border border-white/10 p-2 text-zinc-400 transition-colors hover:text-orange-400"
                      >

                        {copied ? (
                          <Check className="h-4 w-4 text-emerald-400" />
                        ) : (
                          <Copy className="h-4 w-4" />
                        )}

                      </button>

                    ) : method.href ? (

                      <a
                        href={method.href}
                        target={
                          method.href.startsWith('https')
                            ? '_blank'
                            : undefined
                        }
                        rel="noopener noreferrer"
                        aria-label={method.title}
                        className="rounded-lg p-2 text-zinc-500 transition-colors hover:text-orange-400"
                      >

                        <ArrowUpRight className="h-4 w-4" />

                      </a>

                    ) : null}

                  </div>

                </div>

              )

            })}

          </div>

          {/* Right contact form */}

          <div className="overflow-hidden rounded-3xl border border-white/10 bg-[#111111] lg:col-span-3">

            <div className="flex items-center justify-between border-b border-white/10 px-6 py-5">

              <div className="flex items-center gap-3">

                <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-orange-500/20 bg-orange-500/10">

                  <Send className="h-4 w-4 text-orange-400" />

                </div>

                <span className="font-mono text-[10px] tracking-widest text-zinc-400">
                  MESSAGE TERMINAL
                </span>

              </div>

              <div className="flex gap-1.5">

                <span className="h-2 w-2 rounded-full bg-red-400/60" />

                <span className="h-2 w-2 rounded-full bg-yellow-400/60" />

                <span className="h-2 w-2 rounded-full bg-emerald-400/60" />

              </div>

            </div>

            <div className="p-6 sm:p-9">

              {submitted ? (

                <div
                  role="status"
                  className="contact-reveal flex min-h-[520px] flex-col items-center justify-center text-center"
                >

                  <div className="mb-8 flex h-28 w-28 items-center justify-center rounded-full border border-emerald-500/30 bg-emerald-500/10 shadow-[0_0_40px_#34d39920]">

                    <CheckCircle2
                      className="h-14 w-14 text-emerald-400"
                      strokeWidth={1.5}
                    />

                  </div>

                  <h3 className="text-3xl font-black text-white">
                    Message Submitted!
                  </h3>

                  <p className="mt-4 max-w-sm text-sm leading-relaxed text-zinc-400">
                    Thank you for reaching out.
                    Your message was accepted by the contact form.
                  </p>

                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false)
                      setSelected('')
                      form.reset()
                    }}
                    className="mt-8 rounded-xl border border-orange-500/30 bg-orange-500/10 px-6 py-3 text-sm font-semibold text-orange-400 transition-colors hover:bg-orange-500/20"
                  >
                    Send Another Message
                  </button>

                </div>

              ) : (

                <>

                  <h3 className="text-2xl font-bold text-white sm:text-3xl">
                    Send me a message.
                  </h3>

                  <p className="mt-3 text-sm leading-relaxed text-zinc-500">
                    Tell me what you have in mind.
                    Every great collaboration starts with a conversation.
                  </p>

                  {/* Opportunity selection */}

                  <div className="mb-8 mt-8">

                    <p className="mb-4 text-xs font-medium text-zinc-400">
                      What would you like to discuss?
                    </p>

                    <div className="flex flex-wrap gap-2">

                      {opportunities.map((item) => (

                        <button
                          key={item.label}
                          type="button"
                          aria-pressed={selected === item.label}
                          onClick={() => {

                            setSelected(item.label)

                            form.setValue(
                              'subject',
                              item.label,
                              { shouldValidate: true }
                            )

                          }}
                          className={`flex items-center gap-2 rounded-xl border px-3 py-3 text-xs transition-all ${
                            selected === item.label
                              ? 'border-orange-500/60 bg-orange-500/10 text-orange-400'
                              : 'border-white/10 bg-[#090909] text-zinc-400 hover:border-orange-500/30'
                          }`}
                        >

                          <item.icon className="h-4 w-4" />

                          {item.label}

                        </button>

                      ))}

                    </div>

                  </div>

                  <form
                    onSubmit={form.handleSubmit(onSubmit)}
                    className="space-y-6"
                    noValidate
                  >

                    <div className="grid gap-5 sm:grid-cols-2">

                      <div>

                        <label
                          htmlFor="contact-name"
                          className="mb-2 block text-xs font-medium text-zinc-300"
                        >
                          Full Name *
                        </label>

                        <input
                          id="contact-name"
                          autoComplete="name"
                          placeholder="Your full name"
                          maxLength={100}
                          aria-invalid={!!errors.name}
                          className={inputClass}
                          {...form.register('name')}
                        />

                        {errors.name && (

                          <p role="alert" className="mt-2 text-xs text-red-400">
                            {errors.name.message}
                          </p>

                        )}

                      </div>

                      <div>

                        <label
                          htmlFor="contact-email"
                          className="mb-2 block text-xs font-medium text-zinc-300"
                        >
                          Email Address *
                        </label>

                        <input
                          id="contact-email"
                          type="email"
                          autoComplete="email"
                          placeholder="you@example.com"
                          aria-invalid={!!errors.email}
                          className={inputClass}
                          {...form.register('email')}
                        />

                        {errors.email && (

                          <p role="alert" className="mt-2 text-xs text-red-400">
                            {errors.email.message}
                          </p>

                        )}

                      </div>

                    </div>

                    <div>

                      <label
                        htmlFor="contact-subject"
                        className="mb-2 block text-xs font-medium text-zinc-300"
                      >
                        Subject (optional)
                      </label>

                      <input
                        id="contact-subject"
                        placeholder="What is this about?"
                        maxLength={150}
                        className={inputClass}
                        {...form.register('subject')}
                      />

                      {errors.subject && (

                        <p role="alert" className="mt-2 text-xs text-red-400">
                          {errors.subject.message}
                        </p>

                      )}

                    </div>

                    <div>

                      <label
                        htmlFor="contact-message"
                        className="mb-2 block text-xs font-medium text-zinc-300"
                      >
                        Your Message *
                      </label>

                      <textarea
                        id="contact-message"
                        rows={7}
                        maxLength={2000}
                        placeholder="Tell me about your project, opportunity or ideas..."
                        aria-invalid={!!errors.message}
                        className={`${inputClass} resize-y`}
                        {...form.register('message')}
                      />

                      <div className="mt-2 flex items-center justify-between gap-3">

                        <p
                          role={errors.message ? 'alert' : undefined}
                          className="text-xs text-red-400"
                        >
                          {errors.message?.message}
                        </p>

                        <span className="shrink-0 font-mono text-[10px] text-zinc-500">
                          {message.length} / 2000
                        </span>

                      </div>

                    </div>

                    <button
                      type="submit"
                      disabled={submitting}
                      className="group relative flex w-full items-center justify-center gap-3 overflow-hidden rounded-xl bg-gradient-to-r from-orange-500 to-orange-600 px-6 py-4 text-sm font-bold text-white shadow-[0_0_25px_#f9731625] transition-all hover:shadow-[0_0_35px_#f9731640] disabled:cursor-not-allowed disabled:opacity-50"
                    >

                      {submitting ? (

                        <>

                          <Loader2 className="h-5 w-5 animate-spin" />

                          Submitting Message...

                        </>

                      ) : (

                        <>

                          <Send className="h-5 w-5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />

                          Send Message

                          <ArrowUpRight className="h-4 w-4" />

                        </>

                      )}

                    </button>

                    <div className="flex items-center justify-center gap-2">

                      <ShieldCheck className="h-4 w-4 text-zinc-500" />

                      <p className="text-center text-[11px] text-zinc-500">
                        Please do not include sensitive personal information.
                      </p>

                    </div>

                  </form>

                </>

              )}

            </div>

          </div>

        </div>

        {/* Bottom collaboration banner */}

        <div className="mt-10 overflow-hidden rounded-3xl border border-orange-500/15 bg-gradient-to-r from-[#181009] to-[#111111] p-6 sm:p-9">

          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">

            <div>

              <div className="mb-3 flex items-center gap-2">

                <Sparkles className="h-4 w-4 text-orange-400" />

                <span className="font-mono text-[10px] tracking-widest text-orange-400">
                  LET'S COLLABORATE
                </span>

              </div>

              <h3 className="text-xl font-bold text-white sm:text-2xl">
                Great ideas deserve great execution.
              </h3>

              <p className="mt-3 max-w-xl text-sm leading-relaxed text-zinc-400">
                Interested in software development,
                cybersecurity, AI or cloud computing?
                Let's explore what we can build together.
              </p>

            </div>

            <a
              href="mailto:inanbhat56@gmail.com"
              className="flex shrink-0 items-center justify-center gap-3 rounded-xl border border-orange-500/30 bg-orange-500/10 px-6 py-4 text-sm font-semibold text-orange-400 transition-colors hover:bg-orange-500/20"
            >

              <Mail className="h-5 w-5" />

              Email Me Directly

              <ArrowUpRight className="h-4 w-4" />

            </a>

          </div>

        </div>

        <div className="mt-12 text-center">

          <p className="font-mono text-[10px] tracking-[0.25em] text-zinc-500">
            CONNECT. COLLABORATE. CREATE.
          </p>

          <div className="mx-auto mt-5 h-px w-24 bg-gradient-to-r from-transparent via-orange-500 to-transparent" />

        </div>

      </div>

    </section>
  )
}
