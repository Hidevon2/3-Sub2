"use client"

import { useState } from "react"
import { ChevronLeft, ChevronRight } from "lucide-react"

const testimonials = [
  {
    name: "Sarah Johnson",
    role: "Tutor",
    avatar: "👩‍🏫",
    quote:
      "Skill-Link helped me connect with students in my neighborhood. It's so easy to use and the community is wonderful!",
  },
  {
    name: "Marcus Chen",
    role: "Gardener",
    avatar: "👨‍🌾",
    quote: "I found an amazing gardener through Skill-Link who transformed my backyard. Highly recommend!",
  },
  {
    name: "Emma Rodriguez",
    role: "Babysitter",
    avatar: "👩‍🍼",
    quote: "As a new parent, finding trustworthy childcare was stressful. Skill-Link made it simple and safe.",
  },
]

export default function Testimonials() {
  const [current, setCurrent] = useState(0)

  const next = () => setCurrent((current + 1) % testimonials.length)
  const prev = () => setCurrent((current - 1 + testimonials.length) % testimonials.length)

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-blue-50">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Community Highlights</h2>
          <p className="text-lg text-gray-600">See what our community members are saying</p>
        </div>

        <div className="relative">
          <div className="bg-white rounded-3xl p-12 shadow-lg border border-blue-100">
            <div className="flex items-center gap-4 mb-6">
              <div className="text-5xl">{testimonials[current].avatar}</div>
              <div>
                <h3 className="font-bold text-gray-900">{testimonials[current].name}</h3>
                <p className="text-blue-600 font-medium">{testimonials[current].role}</p>
              </div>
            </div>
            <p className="text-lg text-gray-700 italic mb-8">"{testimonials[current].quote}"</p>

            <div className="flex gap-4 justify-center">
              <button onClick={prev} className="p-2 hover:bg-blue-100 rounded-full transition">
                <ChevronLeft size={24} className="text-blue-600" />
              </button>
              <div className="flex gap-2">
                {testimonials.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrent(index)}
                    className={`w-2 h-2 rounded-full transition ${index === current ? "bg-blue-600" : "bg-blue-200"}`}
                  />
                ))}
              </div>
              <button onClick={next} className="p-2 hover:bg-blue-100 rounded-full transition">
                <ChevronRight size={24} className="text-blue-600" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
