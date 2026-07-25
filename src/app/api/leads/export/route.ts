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

    const leads = await prisma.lead.findMany({
      orderBy: { createdAt: 'desc' },
    })

    const headers = ['ID', 'Name', 'Email', 'Budget', 'Message', 'Status', 'Created At', 'Updated At']
    const rows = leads.map((lead) => [
      lead.id,
      `"${lead.name.replace(/"/g, '""')}"`,
      lead.email,
      lead.budget,
      `"${lead.message.replace(/"/g, '""')}"`,
      lead.status,
      new Date(lead.createdAt).toISOString(),
      new Date(lead.updatedAt).toISOString(),
    ])

    const csv = [headers.join(','), ...rows.map((row) => row.join(','))].join('\n')

    return new NextResponse(csv, {
      headers: {
        'Content-Type': 'text/csv',
        'Content-Disposition': `attachment; filename="leads-${new Date().toISOString().split('T')[0]}.csv"`,
      },
    })
  } catch (error) {
    console.error('Error exporting leads:', error)
    return NextResponse.json(
      { success: false, error: 'Internal server error' },
      { status: 500 }
    )
  }
}
