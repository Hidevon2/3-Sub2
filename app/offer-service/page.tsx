"use client"

import type React from "react"

import Header from "@/components/header"
import Link from "next/link"
import { useState } from "react"
import { ArrowLeft } from "lucide-react"

export default function OfferServicePage() {
  const [selectedCategory, setSelectedCategory] = useState("Plumber")
  const [serviceTitle, setServiceTitle] = useState("")
  const [description, setDescription] = useState("")

  const categories = [
    { name: "Plumber", icon: "🔧" },
    { name: "Tutor", icon: "📚" },
    { name: "Baby Sitting", icon: "👶" },
    { name: "Gardening", icon: "🌱" },
    { name: "Other", icon: "•••" },
  ]

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log("[v0] Service submitted:", { selectedCategory, serviceTitle, description })
    // Handle service submission here
  }

  return (
    <main className="min-h-screen bg-background">
      <Header />

      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Back Button */}
        <Link href="/home" className="flex items-center gap-2 text-blue-600 hover:text-blue-700 mb-8">
          <ArrowLeft size={20} />
          <span className="font-semibold">Back to Home</span>
        </Link>

        {/* Form Container */}
        <div className="bg-white rounded-2xl p-8 shadow-lg">
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">OFFER A SERVICE</h1>
            <p className="text-gray-600">Fill out the details of the service you want to provide.</p>
          </div>

          {/* Category Icons */}
          <div className="flex justify-center gap-4 mb-8 flex-wrap">
            {categories.map((category) => (
              <button
                key={category.name}
                onClick={() => setSelectedCategory(category.name)}
                className={`flex flex-col items-center gap-2 p-4 rounded-lg transition border-2 ${
                  selectedCategory === category.name
                    ? "bg-blue-100 border-blue-500"
                    : "bg-gray-100 border-transparent hover:bg-gray-200"
                }`}
              >
                <span className="text-3xl">{category.icon}</span>
                <span className="text-xs font-medium text-gray-700 text-center">{category.name}</span>
              </button>
            ))}
          </div>

          {/* Form Fields */}
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <input
                type="text"
                placeholder="Service Title:"
                value={serviceTitle}
                onChange={(e) => setServiceTitle(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 placeholder-gray-400"
                required
              />
            </div>

            <div>
              <textarea
                placeholder="Description:"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 placeholder-gray-400 resize-none h-32"
                required
              />
            </div>

            {/* Buttons */}
            <div className="flex gap-4 pt-4">
              <button
                type="submit"
                className="flex-1 bg-teal-500 text-white py-3 rounded-lg font-semibold hover:bg-teal-600 transition"
              >
                Submit Service
              </button>
              <Link href="/home" className="flex-1">
                <button
                  type="button"
                  className="w-full bg-gray-200 text-gray-900 py-3 rounded-lg font-semibold hover:bg-gray-300 transition"
                >
                  Cancel
                </button>
              </Link>
            </div>
          </form>
        </div>
      </div>
    </main>
  )
}
