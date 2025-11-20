import { BookOpen, Leaf, Wrench, Baby } from "lucide-react"

export default function ActionCards() {
  return (
    <section className="py-16 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-2 gap-8">
          {/* Offer a Service */}
          <div className="group bg-gradient-to-br from-blue-50 to-blue-100 rounded-3xl p-8 hover:shadow-xl transition cursor-pointer border border-blue-200">
            <div className="flex items-start justify-between mb-6">
              <div>
                <h3 className="text-2xl font-bold text-gray-900 mb-2">Offer a Service</h3>
                <p className="text-gray-600">Share your skills and help your community</p>
              </div>
              <div className="w-12 h-12 bg-blue-500 rounded-full flex items-center justify-center text-white">
                <Wrench size={24} />
              </div>
            </div>
            <div className="flex gap-3 flex-wrap">
              <div className="flex items-center gap-2 bg-white rounded-full px-4 py-2">
                <BookOpen size={18} className="text-blue-600" />
                <span className="text-sm text-gray-700">Tutoring</span>
              </div>
              <div className="flex items-center gap-2 bg-white rounded-full px-4 py-2">
                <Leaf size={18} className="text-green-600" />
                <span className="text-sm text-gray-700">Gardening</span>
              </div>
              <div className="flex items-center gap-2 bg-white rounded-full px-4 py-2">
                <Baby size={18} className="text-pink-600" />
                <span className="text-sm text-gray-700">Babysitting</span>
              </div>
              <div className="flex items-center gap-2 bg-white rounded-full px-4 py-2">
                <Wrench size={18} className="text-orange-600" />
                <span className="text-sm text-gray-700">Plumbing</span>
              </div>
            </div>
            <button className="mt-6 w-full bg-blue-600 text-white py-3 rounded-full font-semibold hover:bg-blue-700 transition">
              Start Offering
            </button>
          </div>

          {/* Find a Service */}
          <div className="group bg-gradient-to-br from-purple-50 to-purple-100 rounded-3xl p-8 hover:shadow-xl transition cursor-pointer border border-purple-200">
            <div className="flex items-start justify-between mb-6">
              <div>
                <h3 className="text-2xl font-bold text-gray-900 mb-2">Find a Service</h3>
                <p className="text-gray-600">Discover trusted services near you</p>
              </div>
              <div className="w-12 h-12 bg-purple-500 rounded-full flex items-center justify-center text-white">
                <Wrench size={24} />
              </div>
            </div>
            <div className="flex gap-3 flex-wrap">
              <div className="flex items-center gap-2 bg-white rounded-full px-4 py-2">
                <BookOpen size={18} className="text-blue-600" />
                <span className="text-sm text-gray-700">Tutoring</span>
              </div>
              <div className="flex items-center gap-2 bg-white rounded-full px-4 py-2">
                <Leaf size={18} className="text-green-600" />
                <span className="text-sm text-gray-700">Gardening</span>
              </div>
              <div className="flex items-center gap-2 bg-white rounded-full px-4 py-2">
                <Baby size={18} className="text-pink-600" />
                <span className="text-sm text-gray-700">Babysitting</span>
              </div>
              <div className="flex items-center gap-2 bg-white rounded-full px-4 py-2">
                <Wrench size={18} className="text-orange-600" />
                <span className="text-sm text-gray-700">Plumbing</span>
              </div>
            </div>
            <button className="mt-6 w-full bg-purple-600 text-white py-3 rounded-full font-semibold hover:bg-purple-700 transition">
              Browse Services
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
