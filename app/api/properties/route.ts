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

    const user = await prisma.user.findUnique({
      where: { id: userId },
    })

    if (!user) {
      return NextResponse.json({ error: 'User not found' }, { status: 404 })
    }

    let properties
    if (user.role === 'OWNER') {
      properties = await prisma.property.findMany({
        where: { ownerId: userId },
        include: { tenancies: true, maintenanceJobs: true },
      })
    } else if (user.role === 'MANAGER') {
      properties = await prisma.property.findMany({
        where: { managerId: userId },
        include: { tenancies: true, maintenanceJobs: true },
      })
    } else if (user.role === 'TENANT') {
      properties = await prisma.property.findMany({
        where: {
          tenancies: {
            some: { tenantId: userId },
          },
        },
        include: { tenancies: true },
      })
    } else {
      properties = []
    }

    return NextResponse.json({ properties })
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to fetch properties' },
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

    const property = await prisma.property.create({
      data: {
        ...data,
        ownerId: userId,
      },
    })

    return NextResponse.json({ property }, { status: 201 })
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to create property' },
      { status: 500 }
    )
  }
}
