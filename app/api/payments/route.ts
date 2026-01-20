import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/db'
import { cookies } from 'next/headers'
import { PaymentStatus } from '@prisma/client'

export async function GET(request: NextRequest) {
  try {
    const cookieStore = await cookies()
    const userId = cookieStore.get('userId')?.value

    if (!userId) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const payments = await prisma.payment.findMany({
      where: {
        OR: [
          { userId },
          {
            tenancy: {
              property: {
                ownerId: userId,
              },
            },
          },
        ],
      },
      include: {
        tenancy: {
          include: { property: true },
        },
        user: true,
      },
    })

    return NextResponse.json({ payments })
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to fetch payments' },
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

    const payment = await prisma.payment.create({
      data: {
        ...data,
        status: PaymentStatus.PENDING,
      },
      include: {
        tenancy: { include: { property: true } },
        user: true,
      },
    })

    return NextResponse.json({ payment }, { status: 201 })
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to create payment' },
      { status: 500 }
    )
  }
}
