"use client"

import type React from "react"
import { useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"

export default function LoginPage() {
  const [username, setUsername] = useState("")
  const [password, setPassword] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const router = useRouter()

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    setTimeout(() => {
      localStorage.setItem("isAuthenticated", "true")
      localStorage.setItem("userEmail", username)
      setIsLoading(false)
      router.push("/home")
    }, 1000)
  }

  const handleBack = () => {
    router.back()
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-400 via-blue-300 to-blue-200 flex items-center justify-center px-4 relative overflow-hidden">
      {/* Decorative circles */}
      <div className="absolute top-16 left-12 w-24 h-24 bg-blue-500 rounded-full opacity-80"></div>
      <div className="absolute top-24 left-8 w-12 h-12 bg-blue-300 rounded-full opacity-60"></div>
      <div className="absolute bottom-20 right-12 w-32 h-32 bg-blue-500 rounded-full opacity-70"></div>
      <div className="absolute bottom-32 right-8 w-16 h-16 bg-blue-300 rounded-full opacity-50"></div>

      {/* Login Card */}
      <div className="w-full max-w-sm relative z-10">
        <div className="bg-white rounded-3xl shadow-2xl p-10">
          {/* Title */}
          <h1 className="text-4xl font-light text-blue-400 text-center mb-8">Log In</h1>

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Username Input */}
            <div>
              <label className="block text-gray-400 text-sm mb-2">Username:</label>
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="w-full bg-transparent border-b-2 border-gray-300 focus:border-blue-400 outline-none px-2 py-2 text-gray-600"
                required
              />
            </div>

            {/* Password Input */}
            <div>
              <label className="block text-gray-400 text-sm mb-2">Password:</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-transparent border-b-2 border-gray-300 focus:border-blue-400 outline-none px-2 py-2 text-gray-600"
                required
              />
            </div>

            {/* Sign Up Link */}
            <div className="text-center">
              <p className="text-sm text-gray-400">
                Don't have an account?{" "}
                <Link href="/register" className="text-blue-400 hover:text-blue-500 font-medium">
                  Sign up
                </Link>
              </p>
            </div>

            {/* Buttons */}
            <div className="flex gap-3 pt-6">
              <button
                type="submit"
                disabled={isLoading}
                className="flex-1 bg-blue-500 hover:bg-blue-600 text-white font-semibold py-2 rounded-lg transition disabled:opacity-50 uppercase text-sm"
              >
                {isLoading ? "..." : "ENTER"}
              </button>
              <button
                type="button"
                onClick={handleBack}
                className="flex-1 bg-blue-500 hover:bg-blue-600 text-white font-semibold py-2 rounded-lg transition uppercase text-sm"
              >
                BACK
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  )
}
