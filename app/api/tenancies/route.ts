import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/db'
import { cookies } from 'next/headers'

export async function GET(request: NextRequest) {
  try {
    const cookieStore = await cookies()
    const userId = cookieStore.get('userId')?.value

    if (!userId) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const tenancies = await prisma.tenancy.findMany({
      where: {
        OR: [
          { property: { ownerId: userId } },
          { property: { managerId: userId } },
          { tenantId: userId },
        ],
      },
      include: {
        property: true,
        tenant: true,
        payments: true,
      },
    })

    return NextResponse.json({ tenancies })
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to fetch tenancies' },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    const cookieStore = await cookies()
    const userId = cookieStore.get('userId')?.value

    if (!userId) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const data = await request.json()

    const tenancy = await prisma.tenancy.create({
      data,
      include: { property: true, tenant: true },
    })

    return NextResponse.json({ tenancy }, { status: 201 })
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to create tenancy' },
      { status: 500 }
    )
  }
}
