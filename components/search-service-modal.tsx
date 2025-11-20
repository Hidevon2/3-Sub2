"use client"

import { X } from "lucide-react"
import { useState } from "react"

interface SearchServiceModalProps {
  isOpen: boolean
  onClose: () => void
}

export default function SearchServiceModal({ isOpen, onClose }: SearchServiceModalProps) {
  const [selectedCategory, setSelectedCategory] = useState("Plumber")
  const [serviceTitle, setServiceTitle] = useState("")
  const [description, setDescription] = useState("")

  const categories = [
    { name: "Plumber", icon: "🔧" },
    { name: "Tutor", icon: "📚" },
    { name: "Baby Sitting", icon: "👶" },
    { name: "Other", icon: "•••" },
  ]

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl max-w-md w-full p-8 relative">
        <button onClick={onClose} className="absolute top-4 right-4 text-gray-400 hover:text-gray-600">
          <X size={24} />
        </button>

        <div className="text-center mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">FIND NEEDED SERVICE</h2>
          <p className="text-gray-600 text-sm">Fill out the details of the service you are finding.</p>
        </div>

        {/* Category Icons */}
        <div className="flex justify-center gap-4 mb-8">
          {categories.map((category) => (
            <button
              key={category.name}
              onClick={() => setSelectedCategory(category.name)}
              className={`flex flex-col items-center gap-2 p-3 rounded-lg transition ${
                selectedCategory === category.name
                  ? "bg-blue-100 border-2 border-blue-500"
                  : "bg-gray-100 border-2 border-transparent hover:bg-gray-200"
              }`}
            >
              <span className="text-2xl">{category.icon}</span>
              <span className="text-xs font-medium text-gray-700 text-center">{category.name}</span>
            </button>
          ))}
        </div>

        {/* Form Fields */}
        <div className="space-y-4 mb-6">
          <input
            type="text"
            placeholder="Service Title:"
            value={serviceTitle}
            onChange={(e) => setServiceTitle(e.target.value)}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 placeholder-gray-400"
          />
          <textarea
            placeholder="Description:"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 placeholder-gray-400 resize-none h-24"
          />
        </div>

        {/* Buttons */}
        <div className="flex gap-3">
          <button className="flex-1 bg-teal-500 text-white py-2 rounded-lg font-semibold hover:bg-teal-600 transition">
            Submit Service
          </button>
          <button
            onClick={onClose}
            className="flex-1 bg-gray-200 text-gray-900 py-2 rounded-lg font-semibold hover:bg-gray-300 transition"
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
  )
}
