"use client"

import { Menu, X } from "lucide-react"
import { useState, useEffect } from "react"
import Image from "next/image"
import Link from "next/link"
import { useRouter } from "next/navigation"

export default function Header() {
  const [isOpen, setIsOpen] = useState(false)
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const router = useRouter()

  useEffect(() => {
    const authState = localStorage.getItem("isAuthenticated") === "true"
    setIsAuthenticated(authState)
  }, [])

  const handleLogout = () => {
    localStorage.removeItem("isAuthenticated")
    setIsAuthenticated(false)
    router.push("/")
  }

  return (
    <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-blue-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
            <Image src="/logo.png" alt="Skill-Link Logo" width={32} height={32} className="w-8 h-8" />
            <span className="font-bold text-xl text-gray-900">Skill-Link</span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            <Link href="/home" className="text-gray-700 hover:text-blue-600 transition">
              Home
            </Link>
            <Link href="/about" className="text-gray-700 hover:text-blue-600 transition">
              About
            </Link>
            <Link href="/messages" className="text-gray-700 hover:text-blue-600 transition">
              Messages
            </Link>
            {isAuthenticated && (
              <Link href="/profile" className="text-gray-700 hover:text-blue-600 transition">
                Profile
              </Link>
            )}
          </nav>

          {/* Desktop Auth */}
          <div className="hidden md:flex items-center gap-4">
            {isAuthenticated ? (
              <button onClick={handleLogout} className="text-gray-700 hover:text-blue-600 transition font-medium">
                Log Out
              </button>
            ) : (
              <>
                <Link href="/login" className="text-gray-700 hover:text-blue-600 transition font-medium">
                  Login
                </Link>
                <Link
                  href="/register"
                  className="bg-gradient-to-r from-blue-500 to-blue-600 text-white px-6 py-2 rounded-lg hover:from-blue-600 hover:to-blue-700 transition font-medium"
                >
                  Register
                </Link>
              </>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button className="md:hidden" onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <nav className="md:hidden pb-4 space-y-2">
            <Link href="/home" className="block px-4 py-2 text-gray-700 hover:bg-blue-50 rounded-lg">
              Home
            </Link>
            <Link href="/about" className="block px-4 py-2 text-gray-700 hover:bg-blue-50 rounded-lg">
              About
            </Link>
            <Link href="/messages" className="block px-4 py-2 text-gray-700 hover:bg-blue-50 rounded-lg">
              Messages
            </Link>
            {isAuthenticated && (
              <Link href="/profile" className="block px-4 py-2 text-gray-700 hover:bg-blue-50 rounded-lg">
                Profile
              </Link>
            )}
            {isAuthenticated ? (
              <button
                onClick={handleLogout}
                className="w-full text-left px-4 py-2 text-gray-700 hover:bg-blue-50 rounded-lg"
              >
                Log Out
              </button>
            ) : (
              <>
                <Link href="/login" className="block px-4 py-2 text-gray-700 hover:bg-blue-50 rounded-lg">
                  Login
                </Link>
                <Link href="/register" className="block px-4 py-2 text-gray-700 hover:bg-blue-50 rounded-lg">
                  Register
                </Link>
              </>
            )}
          </nav>
        )}
      </div>
    </header>
  )
}
