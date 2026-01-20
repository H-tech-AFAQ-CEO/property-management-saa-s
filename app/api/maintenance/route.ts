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

    const jobs = await prisma.maintenanceJob.findMany({
      where: {
        OR: [
          { property: { ownerId: userId } },
          { property: { managerId: userId } },
          { vendorId: userId },
        ],
      },
      include: {
        property: true,
        vendor: true,
      },
    })

    return NextResponse.json({ jobs })
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to fetch maintenance jobs' },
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

    const job = await prisma.maintenanceJob.create({
      data,
      include: { property: true, vendor: true },
    })

    return NextResponse.json({ job }, { status: 201 })
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to create maintenance job' },
      { status: 500 }
    )
  }
}
