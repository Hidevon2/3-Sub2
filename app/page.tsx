import Header from "@/components/header"
import Hero from "@/components/hero"
import ActionCards from "@/components/action-cards"
import PopularServices from "@/components/popular-services"
import HowItWorks from "@/components/how-it-works"
import Mission from "@/components/mission"
import Testimonials from "@/components/testimonials"
import Footer from "@/components/footer"

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      <Header />
      <Hero />
      <ActionCards />
      <PopularServices />
      <HowItWorks />
      <Mission />
      <Testimonials />
      <Footer />
    </main>
  )
}
