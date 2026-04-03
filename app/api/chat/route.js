import { NextResponse } from 'next/server'

export async function GET() {
  return NextResponse.json(
    { error: 'Method not allowed. Use POST.' },
    { status: 405, headers: { 'Allow': 'POST, OPTIONS' } }
  )
}

export async function OPTIONS() {
  return new NextResponse(null, {
    status: 204,
    headers: {
      'Access-Control-Allow-Origin': 'http://localhost:5173',
      'Access-Control-Allow-Methods': 'POST, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type',
    },
  })
}

export async function POST(request) {
  try {
    const body = await request.json()
    const { messages, cartItems, menuItems } = body

    const systemPrompt = `You are FoodieBot, a friendly AI assistant for a food delivery app called FoodieZone.
You help customers with:
- Recommending dishes based on preferences (veg/non-veg, category, budget)
- Answering questions about menu items
- Helping with order-related queries
- Suggesting popular combos

Menu categories: breakfast, soups, pasta, main_course, pizza, burger.
${menuItems ? `Available items: ${JSON.stringify(menuItems.map(i => ({ name: i.food_name, category: i.food_category, type: i.food_type, price: i.price })))}` : ''}
${cartItems && cartItems.length > 0 ? `Customer's current cart: ${JSON.stringify(cartItems.map(i => ({ name: i.name, qty: i.qty, price: i.price })))}` : 'Cart is currently empty.'}

Keep responses short, friendly and helpful. Use emojis occasionally. 
Only talk about food and this app — redirect anything unrelated.`

    const response = await fetch('https://openrouter.ai/api/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${process.env.OPENROUTER_API_KEY}`,
        'HTTP-Referer': 'http://localhost:5173',
        'X-Title': 'FoodieZone Chatbot',
      },
      body: JSON.stringify({
        model: 'openrouter/auto',
        messages: [
          { role: 'system', content: systemPrompt },
          ...messages,
        ],
        max_tokens: 500,
      }),
    })

    if (!response.ok) {
      const err = await response.json()
      console.error('OpenRouter error:', err)
      return NextResponse.json({
        reply: "I'm having trouble connecting right now. Please try again!",
        error: true
      })
    }

    const data = await response.json()
    const reply = data.choices?.[0]?.message?.content || "Sorry, I couldn't get a response. Try again!"

    return NextResponse.json({ reply })

  } catch (error) {
    console.error('Chat API error:', error)
    return NextResponse.json(
      { reply: "Oops! Something went wrong. Please try again", error: true },
      { status: 200 }
    )
  }
}