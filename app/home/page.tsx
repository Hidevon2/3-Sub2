"use client"

import Header from "@/components/header"
import SearchServiceModal from "@/components/search-service-modal"
import { Search, Star } from "lucide-react"
import { useState, useEffect } from "react"
import Link from "next/link"

export default function HomePage() {
  const [isLoading, setIsLoading] = useState(true)
  const [selectedService, setSelectedService] = useState("Offering Services")
  const [isSearchModalOpen, setIsSearchModalOpen] = useState(false)

  const [people, setPeople] = useState([
    {
      id: 1,
      name: "Isabelle Harrison",
      rating: Math.floor(Math.random() * 5) + 1,
      reviews: 120,
      service: "Tutoring",
      price: 25,
    },
    {
      id: 2,
      name: "Arthur Pendleton",
      rating: Math.floor(Math.random() * 5) + 1,
      reviews: 150,
      service: "Tutoring",
      price: 30,
    },
    {
      id: 3,
      name: "Arthur Pendleton",
      rating: Math.floor(Math.random() * 5) + 1,
      reviews: 95,
      service: "Tutoring",
      price: 28,
    },
    {
      id: 4,
      name: "Arthur Pendleton",
      rating: Math.floor(Math.random() * 5) + 1,
      reviews: 80,
      service: "Tutoring",
      price: 22,
    },
    {
      id: 5,
      name: "Arthur Pendleton",
      rating: Math.floor(Math.random() * 5) + 1,
      reviews: 70,
      service: "Tutoring",
      price: 20,
    },
    {
      id: 6,
      name: "Arthur Pendleton",
      rating: Math.floor(Math.random() * 5) + 1,
      reviews: 110,
      service: "Tutoring",
      price: 26,
    },
  ])
  const [userRatings, setUserRatings] = useState<Record<number, number>>({})
  const [sortBy, setSortBy] = useState("best-rated")

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false)
    }, 2500)
    return () => clearTimeout(timer)
  }, [])

  const services = [
    { id: 1, name: "Offering Services", icon: "🎯" },
    { id: 2, name: "Popular Services", icon: "⭐" },
    { id: 3, name: "Consulting Services", icon: "💼" },
  ]

  const handleRate = (personId: number, rating: number) => {
    setUserRatings({ ...userRatings, [personId]: rating })
    // Reorder people based on rating and price
    const sorted = [...people].sort((a, b) => {
      const ratingA = userRatings[a.id] || a.rating
      const ratingB = userRatings[b.id] || b.rating
      if (ratingB !== ratingA) return ratingB - ratingA
      return a.price - b.price
    })
    setPeople(sorted)
  }

  const getSortedPeople = () => {
    const sorted = [...people].sort((a, b) => {
      if (sortBy === "best-rated") {
        const ratingA = userRatings[a.id] || a.rating
        const ratingB = userRatings[b.id] || b.rating
        return ratingB - ratingA
      } else if (sortBy === "price-low") {
        return a.price - b.price
      }
      return 0
    })
    return sorted
  }

  return (
    <main className="min-h-screen bg-background">
      <Header />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Find a Service Section */}
        <section className="mb-12">
          <div className="bg-gradient-to-r from-blue-400 to-blue-500 rounded-3xl p-8 text-white mb-8">
            <div className="flex flex-col md:flex-row items-center justify-between gap-8">
              <div className="flex-1">
                <h2 className="text-3xl font-bold mb-4">Find a Service</h2>
                <div className="flex gap-2 mb-4">
                  <div className="flex-1 relative">
                    <Search className="absolute left-3 top-3 text-gray-400" size={20} />
                    <input
                      type="text"
                      placeholder="Search any Services"
                      onClick={() => setIsSearchModalOpen(true)}
                      className="w-full pl-10 pr-4 py-2 rounded-xl text-gray-900 focus:outline-none cursor-pointer"
                    />
                  </div>
                </div>
                <Link href="/offer-service">
                  <button className="px-6 py-2 bg-blue-700 text-white rounded-full font-semibold hover:bg-blue-800 transition">
                    + Offer Service
                  </button>
                </Link>
              </div>
              <div className="w-32 h-32 bg-white/20 rounded-2xl flex items-center justify-center">
                <span className="text-4xl">👥</span>
              </div>
            </div>
          </div>

          {/* Service Categories */}
          <div className="flex flex-wrap gap-3 mb-8">
            {services.map((service) => (
              <button
                key={service.id}
                onClick={() => {
                  setSelectedService(service.name)
                  if (service.name === "Popular Services") {
                  }
                }}
                className={`px-6 py-2 rounded-full font-semibold transition ${
                  selectedService === service.name
                    ? "bg-blue-600 text-white"
                    : "bg-blue-100 text-blue-600 hover:bg-blue-200"
                }`}
              >
                {service.name}
              </button>
            ))}
          </div>

          {/* Sort and Filter */}
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-xl font-bold text-gray-900">PEOPLE</h3>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 focus:outline-none"
            >
              <option value="best-rated">Sort By: Best Rated</option>
              <option value="price-low">Sort By: Price: Low to High</option>
            </select>
          </div>

          {/* People Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {getSortedPeople().map((person) => (
              <div key={person.id} className="bg-white rounded-2xl p-6 shadow-md hover:shadow-lg transition">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-blue-400 to-blue-600 rounded-full flex items-center justify-center text-white font-bold">
                    {person.name.charAt(0)}
                  </div>
                  <div className="flex-1">
                    <h4 className="font-semibold text-gray-900">{person.name}</h4>
                    <div className="flex items-center gap-1">
                      <div className="flex gap-0.5">
                        {[1, 2, 3, 4, 5].map((star) => (
                          <button
                            key={star}
                            onClick={() => handleRate(person.id, star)}
                            className="transition-transform duration-300 hover:scale-125"
                          >
                            <Star
                              size={16}
                              className={`transition-all duration-300 ${
                                star <= (userRatings[person.id] || person.rating)
                                  ? "text-yellow-400 fill-yellow-400"
                                  : "text-gray-300"
                              }`}
                            />
                          </button>
                        ))}
                      </div>
                      <span className="text-sm text-gray-600 ml-2">
                        {userRatings[person.id] || person.rating} ({person.reviews})
                      </span>
                    </div>
                  </div>
                </div>
                <div className="flex gap-2 mb-4">
                  <span className="px-3 py-1 bg-blue-100 text-blue-600 rounded-full text-sm font-medium">
                    {person.service}
                  </span>
                  <span className="px-3 py-1 bg-green-100 text-green-600 rounded-full text-sm font-medium">
                    ${person.price}/hr
                  </span>
                </div>
                <button className="w-full bg-blue-600 text-white py-2 rounded-lg font-semibold hover:bg-blue-700 transition">
                  Contact
                </button>
              </div>
            ))}
          </div>
        </section>
      </div>

      <SearchServiceModal isOpen={isSearchModalOpen} onClose={() => setIsSearchModalOpen(false)} />
    </main>
  )
}
