import { NextResponse } from 'next/server'
import prisma from '../../../lib/prisma'

export async function POST(request) {
  try {
    const body = await request.json()
    const { items, total } = body

    if (!items || items.length === 0) {
      return NextResponse.json({ error: 'No items in order' }, { status: 400 })
    }

    const order = await prisma.order.create({
      data: {
        total,
        items: {
          create: items.map((item) => ({
            foodName: item.name,
            price: item.price,
            qty: item.qty,
          })),
        },
      },
    })

    return NextResponse.json(order, { status: 201 })
  } catch (error) {
    console.error('Order creation error:', error)
    return NextResponse.json({ error: 'Failed to place order' }, { status: 500 })
  }
}

export async function GET() {
  try {
    const orders = await prisma.order.findMany({
      include: { items: true },
      orderBy: { createdAt: 'desc' },
    })
    return NextResponse.json(orders)
  } catch (error) {
    console.error('Orders fetch error:', error)
    return NextResponse.json({ error: 'Failed to fetch orders' }, { status: 500 })
  }
}
