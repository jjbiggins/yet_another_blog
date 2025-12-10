import { NextResponse } from 'next/server'

export async function GET() {
  try {
    // Using Unsplash Source API for popular images (no auth required)
    // For production, use the official Unsplash API
    const categories = ['nature', 'technology', 'business', 'people', 'architecture', 'travel']
    const images = categories.map((category, i) => {
      const seed = Date.now() + i
      return {
        id: `popular-${i}-${seed}`,
        urls: {
          regular: `https://source.unsplash.com/800x600/?${category}&sig=${seed}`,
          small: `https://source.unsplash.com/400x300/?${category}&sig=${seed}`,
          thumb: `https://source.unsplash.com/200x200/?${category}&sig=${seed}`,
        },
        alt_description: category,
        user: {
          name: 'Unsplash',
        },
      }
    })

    return NextResponse.json({ images })
  } catch (error) {
    console.error('Unsplash popular error:', error)
    return NextResponse.json({ images: [] })
  }
}

