'use client'

import Link from 'next/link'
import SearchBar from './SearchBar'
import ThemeToggle from './ThemeToggle'
import HamburgerMenu from './HamburgerMenu'

export default function Navbar() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-transparent">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Left side - Logo */}
          <Link href="/" className="text-3xl font-serif font-bold text-white">
            Inkwell
          </Link>

          {/* Right side - Icons and buttons */}
          <div className="flex items-center space-x-4">
            <SearchBar />
            <ThemeToggle />
            <HamburgerMenu />
          </div>
        </div>
      </div>
    </nav>
  )
}

