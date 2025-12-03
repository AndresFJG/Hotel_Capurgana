import { Toaster } from '@/components/ui/sonner'
import { Navigation } from '@/components/Navigation'
import { Hero } from '@/components/Hero'
import { About } from '@/components/About'
import { Rooms } from '@/components/Rooms'
import { Gallery } from '@/components/Gallery'
import { Experiences } from '@/components/Experiences'
import { Restaurant } from '@/components/Restaurant'
import { BookingWidget } from '@/components/BookingWidget'
import { Location } from '@/components/Location'
import { Testimonials } from '@/components/Testimonials'
import { Contact } from '@/components/Contact'
import { Footer } from '@/components/Footer'

function App() {
  return (
    <>
      <Navigation />
      <main className="overflow-x-hidden">
        <Hero />
        <About />
        <Rooms />
        <Gallery />
        <Experiences />
        <Restaurant />
        <BookingWidget />
        <Location />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
      <Toaster position="top-center" richColors />
    </>
  )
}

export default App