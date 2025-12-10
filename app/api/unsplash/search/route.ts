import { NextRequest, NextResponse } from 'next/server'

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams
    const query = searchParams.get('q') || ''

    if (!query.trim()) {
      return NextResponse.json({ error: 'Query is required' }, { status: 400 })
    }

    // Using Unsplash Source API (no auth required for basic usage)
    // For production, you should use the official Unsplash API with an access key
    const response = await fetch(
      `https://source.unsplash.com/featured/?${encodeURIComponent(query)}`,
      { redirect: 'follow' }
    )

    // Since Source API redirects, we'll use a different approach
    // Using Unsplash's public API endpoint (limited but works without auth)
    const unsplashResponse = await fetch(
      `https://api.unsplash.com/search/photos?query=${encodeURIComponent(query)}&per_page=20&client_id=${process.env.UNSPLASH_ACCESS_KEY || ''}`,
      {
        headers: {
          'Accept-Version': 'v1',
        },
      }
    )

    if (!unsplashResponse.ok || !process.env.UNSPLASH_ACCESS_KEY) {
      // Fallback: return placeholder images with Unsplash Source URLs
      // Using random seed to get different images
      const placeholderImages = Array.from({ length: 12 }, (_, i) => {
        const seed = Date.now() + i
        return {
          id: `placeholder-${i}-${seed}`,
          urls: {
            regular: `https://source.unsplash.com/800x600/?${encodeURIComponent(query)}&sig=${seed}`,
            small: `https://source.unsplash.com/400x300/?${encodeURIComponent(query)}&sig=${seed}`,
            thumb: `https://source.unsplash.com/200x200/?${encodeURIComponent(query)}&sig=${seed}`,
          },
          alt_description: query,
          user: {
            name: 'Unsplash',
          },
        }
      })

      return NextResponse.json({ images: placeholderImages })
    }

    const data = await unsplashResponse.json()
    const images = data.results?.map((photo: any) => ({
      id: photo.id,
      urls: {
        regular: photo.urls.regular,
        small: photo.urls.small,
        thumb: photo.urls.thumb,
      },
      alt_description: photo.alt_description || photo.description || '',
      user: {
        name: photo.user.name || 'Unknown',
      },
    })) || []

    return NextResponse.json({ images })
  } catch (error) {
    console.error('Unsplash search error:', error)
    // Fallback to placeholder images
    const searchParams = request.nextUrl.searchParams
    const query = searchParams.get('q') || 'nature'
    const placeholderImages = Array.from({ length: 12 }, (_, i) => {
      const seed = Date.now() + i
      return {
        id: `placeholder-${i}-${seed}`,
        urls: {
          regular: `https://source.unsplash.com/800x600/?${encodeURIComponent(query)}&sig=${seed}`,
          small: `https://source.unsplash.com/400x300/?${encodeURIComponent(query)}&sig=${seed}`,
          thumb: `https://source.unsplash.com/200x200/?${encodeURIComponent(query)}&sig=${seed}`,
        },
        alt_description: query,
        user: {
          name: 'Unsplash',
        },
      }
    })
    return NextResponse.json({ images: placeholderImages })
  }
}

