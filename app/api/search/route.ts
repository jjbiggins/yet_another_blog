import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^\w\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .trim()
}

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams
    const query = searchParams.get('q') || ''

    if (!query.trim()) {
      return NextResponse.json({ results: [] })
    }

    const posts = await prisma.post.findMany()

    const results = posts
      .filter((post) => {
        const searchTerm = query.toLowerCase()
        const titleMatch = post.title.toLowerCase().includes(searchTerm)
        const contentMatch = post.content.toLowerCase().includes(searchTerm)
        
        let tagsMatch = false
        try {
          const tags = JSON.parse(post.tags || '[]')
          tagsMatch = tags.some((tag: string) =>
            tag.toLowerCase().includes(searchTerm)
          )
        } catch {
          // Ignore JSON parse errors
        }

        return titleMatch || contentMatch || tagsMatch
      })
      .map((post) => ({
        id: post.id,
        title: post.title,
        slug: slugify(post.title),
      }))

    return NextResponse.json({ results })
  } catch (error) {
    console.error('Search error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}

