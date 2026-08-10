import { db } from '@/lib/db'
import { NextRequest, NextResponse } from 'next/server'

export async function POST(request: NextRequest) {
  try {
    const { path } = await request.json()

    const stat = await db.visitorStat.upsert({
      where: { id: `page-${path}` },
      update: {
        count: { increment: 1 },
      },
      create: {
        id: `page-${path}`,
        path,
        count: 1,
      },
    })

    return NextResponse.json({ count: stat.count })
  } catch (error) {
    console.error('Failed to update visitor stat:', error)
    return NextResponse.json(
      { error: 'Failed to track visit' },
      { status: 500 }
    )
  }
}

export async function GET() {
  try {
    const stats = await db.visitorStat.findMany()
    const total = stats.reduce((sum, s) => sum + s.count, 0)
    return NextResponse.json({ total, pages: stats })
  } catch (error) {
    return NextResponse.json({ total: 0, pages: [] })
  }
}
