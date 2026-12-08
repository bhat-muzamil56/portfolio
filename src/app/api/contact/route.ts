
import { db } from '@/lib/db'
import { sendContactEmail } from '@/lib/mail'
import { NextRequest, NextResponse } from 'next/server'
import { createHash } from 'node:crypto'
import { z } from 'zod'

export const runtime = 'nodejs'

const MAX_BODY_BYTES = 32768

const contactSchema = z.object({
  name: z.string().trim().min(2).max(100),
  email: z.string().trim().email().max(254),
  subject: z.string().trim().max(200).optional(),
  message: z.string().trim().min(10).max(5000),
})

async function checkRateLimit(
  identifier: string,
  limit: number
) {
  const key = createHash('sha256')
    .update(identifier)
    .digest('hex')

  const result = await db.$queryRaw<
    { attempts: number }[]
  >`
    INSERT INTO public.portfolio_rate_limits
      (key, attempts, window_start)
    VALUES (${key}, 1, NOW())

    ON CONFLICT (key) DO UPDATE SET
      attempts = CASE
        WHEN portfolio_rate_limits.window_start
          <= NOW() - INTERVAL '15 minutes'
        THEN 1
        ELSE portfolio_rate_limits.attempts + 1
      END,

      window_start = CASE
        WHEN portfolio_rate_limits.window_start
          <= NOW() - INTERVAL '15 minutes'
        THEN NOW()
        ELSE portfolio_rate_limits.window_start
      END

    RETURNING attempts
  `

  return (result[0]?.attempts ?? limit + 1) <= limit
}

function rateLimitResponse() {
  return NextResponse.json(
    {
      error:
        'Too many messages. Please try again in 15 minutes.',
    },
    {
      status: 429,
      headers: {
        'Retry-After': '900',
      },
    }
  )
}

export async function POST(request: NextRequest) {
  try {
    const reader = request.body?.getReader()

    if (!reader) {
      return NextResponse.json(
        { error: 'Invalid request' },
        { status: 400 }
      )
    }

    const decoder = new TextDecoder()
    let rawBody = ''
    let totalBytes = 0

    while (true) {
      const { done, value } = await reader.read()

      if (done) break

      totalBytes += value.byteLength

      if (totalBytes > MAX_BODY_BYTES) {
        await reader.cancel()

        return NextResponse.json(
          { error: 'Request is too large' },
          { status: 413 }
        )
      }

      rawBody += decoder.decode(value, {
        stream: true,
      })
    }

    rawBody += decoder.decode()

    const body = JSON.parse(rawBody)
    const validated = contactSchema.parse(body)

    // Global spam protection

    const globalAllowed = await checkRateLimit(
      'portfolio-global',
      30
    )

    if (!globalAllowed) {
      return rateLimitResponse()
    }

    // Email-based spam protection

    const emailAllowed = await checkRateLimit(
      `email:${validated.email.toLowerCase()}`,
      3
    )

    if (!emailAllowed) {
      return rateLimitResponse()
    }

    // Save message in Supabase

    const message = await db.contactMessage.create({
      data: {
        name: validated.name,
        email: validated.email,
        subject: validated.subject ?? '',
        message: validated.message,
      },
    })

    // Send Gmail notification

    let emailSent = false

    try {
      await sendContactEmail({
        name: validated.name,
        email: validated.email,
        subject: validated.subject ?? '',
        message: validated.message,
      })

      emailSent = true

      console.log('Portfolio email notification sent')
    } catch {
      console.error('Portfolio email notification failed')
    }

    return NextResponse.json(
      {
        success: true,
        id: message.id,
        emailSent,
      },
      { status: 201 }
    )
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        {
          error: 'Validation failed',
          details: error.issues,
        },
        { status: 400 }
      )
    }

    if (error instanceof SyntaxError) {
      return NextResponse.json(
        { error: 'Invalid request' },
        { status: 400 }
      )
    }

    console.error('Failed to process contact message')

    return NextResponse.json(
      { error: 'Failed to send message' },
      { status: 500 }
    )
  }
}
