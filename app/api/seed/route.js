import { NextResponse } from 'next/server'
import prisma from '../../../lib/prisma'

const foods = [
  { food_name: "Pancakes", food_category: "breakfast", food_type: "veg", price: 499, food_image: "image1.avif" },
  { food_name: "Chicken Soup", food_category: "soups", food_type: "non_veg", price: 399, food_image: "image2.avif" },
  { food_name: "Minestrone Soup", food_category: "soups", food_type: "veg", price: 349, food_image: "image3.avif" },
  { food_name: "Spaghetti Carbonara", food_category: "pasta", food_type: "non_veg", price: 999, food_image: "image4.avif" },
  { food_name: "Veg Alfredo Pasta", food_category: "pasta", food_type: "veg", price: 899, food_image: "image5.avif" },
  { food_name: "Chicken Alfredo Pasta", food_category: "pasta", food_type: "non_veg", price: 1099, food_image: "image6.avif" },
  { food_name: "Paneer Butter Masala", food_category: "main_course", food_type: "veg", price: 799, food_image: "image7.avif" },
  { food_name: "Chicken Biryani", food_category: "main_course", food_type: "non_veg", price: 1199, food_image: "image8.avif" },
  { food_name: "Margherita Pizza", food_category: "pizza", food_type: "veg", price: 649, food_image: "image9.avif" },
  { food_name: "Pepperoni Pizza", food_category: "pizza", food_type: "non_veg", price: 749, food_image: "image10.avif" },
  { food_name: "Veggie Burger", food_category: "burger", food_type: "veg", price: 499, food_image: "image11.avif" },
  { food_name: "Chicken Burger", food_category: "burger", food_type: "non_veg", price: 599, food_image: "image12.avif" },
  { food_name: "Tomato Soup", food_category: "soups", food_type: "veg", price: 299, food_image: "image13.avif" },
  { food_name: "Egg Sandwich", food_category: "breakfast", food_type: "non_veg", price: 349, food_image: "image14.avif" },
  { food_name: "Mushroom Soup", food_category: "soups", food_type: "veg", price: 349, food_image: "image15.avif" },
  { food_name: "Chicken Tikka Masala", food_category: "main_course", food_type: "non_veg", price: 1199, food_image: "image16.avif" },
  { food_name: "Cheese Omelette", food_category: "breakfast", food_type: "non_veg", price: 399, food_image: "image17.avif" },
  { food_name: "Fettuccine Alfredo", food_category: "pasta", food_type: "veg", price: 949, food_image: "image18.avif" },
  { food_name: "Garlic Bread", food_category: "pizza", food_type: "veg", price: 299, food_image: "image19.avif" },
  { food_name: "Fish and Chips", food_category: "main_course", food_type: "non_veg", price: 1099, food_image: "image20.avif" },
  { food_name: "Hash Browns", food_category: "breakfast", food_type: "veg", price: 249, food_image: "image21.avif" },
  { food_name: "Vegetable Soup", food_category: "soups", food_type: "veg", price: 329, food_image: "image22.avif" },
  { food_name: "Egg Fried Rice", food_category: "main_course", food_type: "non_veg", price: 599, food_image: "image23.avif" },
  { food_name: "Hawaiian Pizza", food_category: "pizza", food_type: "non_veg", price: 799, food_image: "image24.avif" },
  { food_name: "Pasta Primavera", food_category: "pasta", food_type: "veg", price: 899, food_image: "image25.avif" },
]

export async function GET() {
  try {
    await prisma.food.deleteMany()
    await prisma.food.createMany({ data: foods })
    return NextResponse.json({ message: 'Database seeded with 25 foods!' })
  } catch (error) {
    console.error('Seed error:', error)
    return NextResponse.json({ error: 'Seeding failed: ' + error.message }, { status: 500 })
  }
}
