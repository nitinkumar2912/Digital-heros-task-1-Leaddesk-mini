import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { auth } from '@/lib/auth'

export async function GET() {
  try {
    const session = await auth()
    if (!session?.user) {
      return NextResponse.json(
        { success: false, error: 'Unauthorized' },
        { status: 401 }
      )
    }

    const [total, newCount, contactedCount, closedCount] = await Promise.all([
      prisma.lead.count(),
      prisma.lead.count({ where: { status: 'NEW' } }),
      prisma.lead.count({ where: { status: 'CONTACTED' } }),
      prisma.lead.count({ where: { status: 'CLOSED' } }),
    ])

    // Monthly data for charts (last 6 months)
    const sixMonthsAgo = new Date()
    sixMonthsAgo.setMonth(sixMonthsAgo.getMonth() - 6)

    const monthlyLeads = await prisma.lead.findMany({
      where: { createdAt: { gte: sixMonthsAgo } },
      select: { createdAt: true },
      orderBy: { createdAt: 'asc' },
    })

    const monthlyData: Record<string, number> = {}
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']

    for (let i = 5; i >= 0; i--) {
      const d = new Date()
      d.setMonth(d.getMonth() - i)
      const key = `${months[d.getMonth()]} ${d.getFullYear()}`
      monthlyData[key] = 0
    }

    monthlyLeads.forEach((lead) => {
      const d = new Date(lead.createdAt)
      const key = `${months[d.getMonth()]} ${d.getFullYear()}`
      if (key in monthlyData) {
        monthlyData[key]++
      }
    })

    // Recent leads for activity feed
    const recentLeads = await prisma.lead.findMany({
      take: 5,
      orderBy: { createdAt: 'desc' },
      select: {
        id: true,
        name: true,
        email: true,
        status: true,
        createdAt: true,
      },
    })

    return NextResponse.json({
      success: true,
      data: {
        stats: { total, new: newCount, contacted: contactedCount, closed: closedCount },
        monthlyData: Object.entries(monthlyData).map(([month, count]) => ({ month, count })),
        statusData: [
          { name: 'New', value: newCount, color: '#3B82F6' },
          { name: 'Contacted', value: contactedCount, color: '#F59E0B' },
          { name: 'Closed', value: closedCount, color: '#10B981' },
        ],
        recentLeads,
      },
    })
  } catch (error) {
    console.error('Error fetching stats:', error)
    return NextResponse.json(
      { success: false, error: 'Internal server error' },
      { status: 500 }
    )
  }
}
