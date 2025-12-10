'use client'

import { useState, useEffect, useRef } from 'react'

interface UnsplashImage {
  id: string
  urls: {
    regular: string
    small: string
    thumb: string
  }
  alt_description: string
  user: {
    name: string
  }
}

interface UnsplashImageSearchProps {
  isOpen: boolean
  onClose: () => void
  onSelectImage: (imageUrl: string) => void
}

export default function UnsplashImageSearch({
  isOpen,
  onClose,
  onSelectImage,
}: UnsplashImageSearchProps) {
  const [query, setQuery] = useState('')
  const [images, setImages] = useState<UnsplashImage[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const searchTimeoutRef = useRef<NodeJS.Timeout>()

  useEffect(() => {
    if (isOpen && query.trim()) {
      searchImages(query)
    } else if (isOpen && !query.trim()) {
      // Load popular images on open
      loadPopularImages()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isOpen, query])

  const loadPopularImages = async () => {
    setLoading(true)
    setError('')
    try {
      const response = await fetch('/api/unsplash/popular')
      const data = await response.json()
      if (data.images) {
        setImages(data.images)
      } else {
        setError('Failed to load images')
      }
    } catch (err) {
      setError('Failed to load images')
    } finally {
      setLoading(false)
    }
  }

  const searchImages = async (searchQuery: string) => {
    if (searchTimeoutRef.current) {
      clearTimeout(searchTimeoutRef.current)
    }

    searchTimeoutRef.current = setTimeout(async () => {
      setLoading(true)
      setError('')
      try {
        const response = await fetch(`/api/unsplash/search?q=${encodeURIComponent(searchQuery)}`)
        const data = await response.json()
        if (data.images) {
          setImages(data.images)
        } else {
          setError(data.error || 'Failed to search images')
        }
      } catch (err) {
        setError('Failed to search images')
      } finally {
        setLoading(false)
      }
    }, 500) // Debounce 500ms
  }

  const handleSelectImage = (imageUrl: string) => {
    onSelectImage(imageUrl)
    onClose()
  }

  if (!isOpen) return null

  return (
    <>
      <div
        className="fixed inset-0 bg-black/50 z-50"
        onClick={onClose}
      />
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-xl w-full max-w-4xl max-h-[90vh] flex flex-col">
          {/* Header */}
          <div className="p-6 border-b border-gray-200 dark:border-gray-700">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                Search Unsplash Images
              </h2>
              <button
                onClick={onClose}
                className="text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
            <input
              type="text"
              placeholder="Search for images..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              autoFocus
            />
          </div>

          {/* Content */}
          <div className="flex-1 overflow-y-auto p-6">
            {loading && (
              <div className="text-center py-12 text-gray-500 dark:text-gray-400">
                Loading images...
              </div>
            )}

            {error && (
              <div className="text-center py-12 text-red-600 dark:text-red-400">
                {error}
              </div>
            )}

            {!loading && !error && images.length === 0 && (
              <div className="text-center py-12 text-gray-500 dark:text-gray-400">
                {query ? 'No images found. Try a different search term.' : 'Start typing to search for images...'}
              </div>
            )}

            {!loading && !error && images.length > 0 && (
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {images.map((image) => (
                  <button
                    key={image.id}
                    onClick={() => handleSelectImage(image.urls.regular)}
                    className="relative aspect-square rounded-lg overflow-hidden hover:opacity-80 transition-opacity group bg-gray-200 dark:bg-gray-700"
                  >
                    <img
                      src={image.urls.small || image.urls.thumb}
                      alt={image.alt_description || 'Unsplash image'}
                      className="w-full h-full object-cover"
                      loading="lazy"
                      onError={(e) => {
                        // Fallback to thumb if small fails
                        if (e.currentTarget.src !== image.urls.thumb) {
                          e.currentTarget.src = image.urls.thumb
                        } else {
                          // Show placeholder if both fail
                          e.currentTarget.src = 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="400" height="400"%3E%3Crect fill="%23ddd" width="400" height="400"/%3E%3Ctext fill="%23999" font-family="sans-serif" font-size="16" dy="10.5" font-weight="bold" x="50%25" y="50%25" text-anchor="middle"%3EImage%3C/text%3E%3C/svg%3E'
                        }
                      }}
                    />
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors" />
                    <div className="absolute bottom-0 left-0 right-0 p-2 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity">
                      <p className="text-white text-xs truncate">{image.user.name}</p>
                    </div>
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  )
}

