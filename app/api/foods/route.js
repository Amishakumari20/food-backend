import { NextResponse } from 'next/server'
import prisma from '../../../lib/prisma'

export async function GET() {
  try {
    const foods = await prisma.food.findMany()
    return NextResponse.json(foods)
  } catch (error) {
    console.error('Foods fetch error:', error)
    return NextResponse.json({ error: 'Failed to fetch foods' }, { status: 500 })
  }
}
