import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { Card, CardContent } from '@/components/ui/card'
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from '@/components/ui/carousel'
import { Star } from '@phosphor-icons/react'
import { testimonials } from '@/lib/data'
import Autoplay from 'embla-carousel-autoplay'

export function Testimonials() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })
  
  const plugin = useRef(
    Autoplay({ delay: 5000, stopOnInteraction: true })
  )
  
  return (
    <section id="testimonials" ref={ref} className="py-20 md:py-32 bg-background">
      <div className="max-w-7xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <div className="flex items-center justify-center gap-2 mb-4">
            {[...Array(5)].map((_, i) => (
              <Star key={i} size={24} weight="fill" className="text-accent" />
            ))}
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Lo Que Dicen Nuestros Huéspedes</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            4.8/5 basado en 324 reseñas
          </p>
        </motion.div>
        
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="max-w-5xl mx-auto"
        >
          <Carousel
            plugins={[plugin.current]}
            className="w-full"
            onMouseEnter={plugin.current.stop}
            onMouseLeave={plugin.current.reset}
          >
            <CarouselContent>
              {testimonials.map((testimonial) => (
                <CarouselItem key={testimonial.id}>
                  <Card className="border-2 border-primary/20">
                    <CardContent className="p-8 md:p-12">
                      <div className="flex flex-col items-center text-center space-y-6">
                        <img
                          src={testimonial.avatar}
                          alt={testimonial.name}
                          className="w-20 h-20 rounded-full"
                        />
                        
                        <div className="flex gap-1">
                          {[...Array(testimonial.rating)].map((_, i) => (
                            <Star key={i} size={20} weight="fill" className="text-accent" />
                          ))}
                        </div>
                        
                        <blockquote className="text-lg md:text-xl text-foreground leading-relaxed max-w-3xl">
                          "{testimonial.text}"
                        </blockquote>
                        
                        <div>
                          <p className="font-bold text-foreground">{testimonial.name}</p>
                          <p className="text-sm text-muted-foreground">{testimonial.country}</p>
                          <p className="text-xs text-muted-foreground mt-1">{testimonial.date}</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious className="hidden md:flex" />
            <CarouselNext className="hidden md:flex" />
          </Carousel>
        </motion.div>
      </div>
    </section>
  )
}
