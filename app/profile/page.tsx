"use client"

import Header from "@/components/header"
import { useState, useEffect } from "react"

export default function ProfilePage() {
  const [profile, setProfile] = useState({
    name: "Lebron James",
    email: "",
    avatar: "L",
    aboutMe: {
      firstName: "Lebron",
      lastName: "James",
      age: "28",
      gender: "Male",
    },
    offeringServices: [
      { id: 1, name: "Tutoring", tags: ["New"] },
      { id: 2, name: "Consulting", tags: ["Active"] },
    ],
    seekingServices: [{ id: 1, name: "Baby Sitter", tags: ["New", "Delete"] }],
  })

  useEffect(() => {
    const storedEmail = localStorage.getItem("userEmail")
    if (storedEmail) {
      setProfile((prev) => ({ ...prev, email: storedEmail }))
    }
  }, [])

  return (
    <main className="min-h-screen bg-background">
      <Header />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Profile Header */}
        <div className="bg-gradient-to-r from-blue-400 to-blue-500 rounded-3xl p-8 text-white mb-8">
          <div className="flex flex-col items-center gap-6">
            <div className="w-24 h-24 bg-white rounded-full flex items-center justify-center text-4xl font-bold text-blue-600">
              {profile.avatar}
            </div>
            <h1 className="text-3xl font-bold">{profile.name}</h1>
            {profile.email && <p className="text-blue-100">{profile.email}</p>}
            <div className="flex gap-4">
              <button className="bg-white text-blue-600 px-6 py-2 rounded-lg font-semibold hover:bg-gray-100 transition">
                Offer Service
              </button>
              <button className="border-2 border-white text-white px-6 py-2 rounded-lg font-semibold hover:bg-white/10 transition">
                Seeks Service
              </button>
            </div>
          </div>
        </div>

        {/* About Me and Services */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* About Me */}
          <div className="bg-white rounded-2xl p-6 shadow-md">
            <h2 className="text-xl font-bold text-gray-900 mb-4">ABOUT ME</h2>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Name</label>
                <input
                  type="text"
                  value={profile.aboutMe.firstName}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none"
                  readOnly
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Last Name</label>
                <input
                  type="text"
                  value={profile.aboutMe.lastName}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none"
                  readOnly
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Age</label>
                <input
                  type="text"
                  value={profile.aboutMe.age}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none"
                  readOnly
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Gender</label>
                <input
                  type="text"
                  value={profile.aboutMe.gender}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none"
                  readOnly
                />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl p-6 shadow-md">
            <h2 className="text-xl font-bold text-gray-900 mb-4">SERVICES</h2>
            <div className="space-y-4">
              <div>
                <h3 className="font-semibold text-gray-700 mb-2">Offering Services</h3>
                {profile.offeringServices.map((service) => (
                  <div key={service.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg mb-2">
                    <span className="font-medium text-gray-900">{service.name}</span>
                    <div className="flex gap-2">
                      {service.tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-3 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-600"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
              <div>
                <h3 className="font-semibold text-gray-700 mb-2">Seeking Services</h3>
                {profile.seekingServices.map((service) => (
                  <div key={service.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg mb-2">
                    <span className="font-medium text-gray-900">{service.name}</span>
                    <div className="flex gap-2">
                      {service.tags.map((tag) => (
                        <span
                          key={tag}
                          className={`px-3 py-1 rounded-full text-xs font-medium ${
                            tag === "Delete" ? "bg-red-100 text-red-600" : "bg-blue-100 text-blue-600"
                          }`}
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
              <button className="w-full mt-4 px-4 py-2 border-2 border-dashed border-gray-300 rounded-lg text-gray-600 font-medium hover:border-blue-600 hover:text-blue-600 transition">
                Upload +
              </button>
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}
