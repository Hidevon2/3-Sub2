"use client"

import type React from "react"
import { useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"

export default function RegisterPage() {
  const [formData, setFormData] = useState({
    firstName: "",
    age: "",
    lastName: "",
    gender: "",
    username: "",
    password: "",
  })
  const [isLoading, setIsLoading] = useState(false)
  const router = useRouter()

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    setTimeout(() => {
      localStorage.setItem("isAuthenticated", "true")
      localStorage.setItem("userEmail", formData.username)
      setIsLoading(false)
      router.push("/home")
    }, 1000)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-400 via-blue-300 to-blue-200 flex items-center justify-center px-4 relative overflow-hidden">
      {/* Top-left circles */}
      <div className="absolute top-16 left-12 w-24 h-24 bg-blue-500 rounded-full opacity-80"></div>
      <div className="absolute top-24 left-8 w-12 h-12 bg-blue-300 rounded-full opacity-60"></div>

      {/* Bottom-right circles */}
      <div className="absolute bottom-20 right-12 w-32 h-32 bg-blue-500 rounded-full opacity-70"></div>
      <div className="absolute bottom-32 right-8 w-16 h-16 bg-blue-300 rounded-full opacity-50"></div>

      <div className="w-full max-w-lg relative z-10">
        <div className="bg-white rounded-3xl shadow-2xl p-10">
          {/* Title */}
          <h1 className="text-3xl font-light text-blue-400 text-center mb-8">Create your account</h1>

          <form onSubmit={handleSubmit}>
            {/* Two Column Layout */}
            <div className="grid grid-cols-2 gap-6 mb-8">
              {/* Left Column */}
              <div className="space-y-6">
                {/* First Name */}
                <div>
                  <label className="block text-gray-600 text-xs font-medium mb-2">First Name</label>
                  <input
                    type="text"
                    name="firstName"
                    value={formData.firstName}
                    onChange={handleChange}
                    className="w-full bg-transparent border-b-2 border-gray-300 focus:border-blue-400 outline-none px-2 py-1 text-gray-600 text-sm"
                    required
                  />
                </div>

                {/* Last Name */}
                <div>
                  <label className="block text-gray-600 text-xs font-medium mb-2">Last Name</label>
                  <input
                    type="text"
                    name="lastName"
                    value={formData.lastName}
                    onChange={handleChange}
                    className="w-full bg-transparent border-b-2 border-gray-300 focus:border-blue-400 outline-none px-2 py-1 text-gray-600 text-sm"
                    required
                  />
                </div>

                {/* Username */}
                <div>
                  <label className="block text-gray-600 text-xs font-medium mb-2">Username</label>
                  <input
                    type="text"
                    name="username"
                    value={formData.username}
                    onChange={handleChange}
                    className="w-full bg-transparent border-b-2 border-gray-300 focus:border-blue-400 outline-none px-2 py-1 text-gray-600 text-sm"
                    required
                  />
                </div>
              </div>

              {/* Right Column */}
              <div className="space-y-6">
                {/* Age */}
                <div>
                  <label className="block text-gray-600 text-xs font-medium mb-2">Age</label>
                  <input
                    type="number"
                    name="age"
                    value={formData.age}
                    onChange={handleChange}
                    className="w-full bg-transparent border-b-2 border-gray-300 focus:border-blue-400 outline-none px-2 py-1 text-gray-600 text-sm"
                    required
                  />
                </div>

                {/* Gender */}
                <div>
                  <label className="block text-gray-600 text-xs font-medium mb-2">Gender</label>
                  <select
                    name="gender"
                    value={formData.gender}
                    onChange={handleChange}
                    className="w-full bg-transparent border-b-2 border-gray-300 focus:border-blue-400 outline-none px-2 py-1 text-gray-600 text-sm"
                    required
                  >
                    <option value="">Select</option>
                    <option value="male">Male</option>
                    <option value="female">Female</option>
                    <option value="other">Other</option>
                  </select>
                </div>

                {/* Password */}
                <div>
                  <label className="block text-gray-600 text-xs font-medium mb-2">Password</label>
                  <input
                    type="password"
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                    className="w-full bg-transparent border-b-2 border-gray-300 focus:border-blue-400 outline-none px-2 py-1 text-gray-600 text-sm"
                    required
                  />
                </div>
              </div>
            </div>

            {/* Log In Link */}
            <div className="text-center mb-6">
              <p className="text-sm text-gray-400">
                Have an account already?{" "}
                <Link href="/login" className="text-blue-400 hover:text-blue-500 font-medium">
                  Log In
                </Link>
              </p>
            </div>

            {/* Create Button */}
            <div className="flex justify-center">
              <button
                type="submit"
                disabled={isLoading}
                className="bg-blue-500 hover:bg-blue-600 text-white font-semibold py-2 px-12 rounded-lg transition disabled:opacity-50 uppercase text-sm"
              >
                {isLoading ? "..." : "Create"}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  )
}
