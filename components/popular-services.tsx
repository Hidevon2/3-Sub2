import { BookOpen, Leaf, Wrench, Baby, Home, Zap } from "lucide-react"

const services = [
  { icon: BookOpen, label: "Tutoring", color: "bg-blue-100", iconColor: "text-blue-600" },
  { icon: Leaf, label: "Gardening", color: "bg-green-100", iconColor: "text-green-600" },
  { icon: Wrench, label: "Plumbing", color: "bg-orange-100", iconColor: "text-orange-600" },
  { icon: Baby, label: "Babysitting", color: "bg-pink-100", iconColor: "text-pink-600" },
  { icon: Home, label: "Cleaning", color: "bg-purple-100", iconColor: "text-purple-600" },
  { icon: Zap, label: "Electrical", color: "bg-yellow-100", iconColor: "text-yellow-600" },
]

export default function PopularServices() {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-white to-blue-50">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Popular Services</h2>
          <p className="text-lg text-gray-600">Explore the most requested services in your community</p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
          {services.map((service, index) => {
            const Icon = service.icon
            return (
              <div
                key={index}
                className="bg-white rounded-2xl p-6 text-center hover:shadow-lg transition cursor-pointer border border-gray-100"
              >
                <div
                  className={`${service.color} w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4`}
                >
                  <Icon size={32} className={service.iconColor} />
                </div>
                <h3 className="font-semibold text-gray-900">{service.label}</h3>
                <p className="text-sm text-gray-500 mt-2">Find or offer {service.label.toLowerCase()}</p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
