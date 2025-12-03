import { motion, useInView } from 'framer-motion'
import { useRef, useEffect, useState } from 'react'
import { WifiHigh, SunHorizon, Leaf } from '@phosphor-icons/react'

function AnimatedCounter({ end, duration = 2, suffix = '' }: { end: number; duration?: number; suffix?: string }) {
  const [count, setCount] = useState(0)
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true })
  
  useEffect(() => {
    if (!isInView) return
    
    let startTime: number | null = null
    const animate = (currentTime: number) => {
      if (!startTime) startTime = currentTime
      const progress = Math.min((currentTime - startTime) / (duration * 1000), 1)
      
      setCount(Math.floor(progress * end))
      
      if (progress < 1) {
        requestAnimationFrame(animate)
      }
    }
    
    requestAnimationFrame(animate)
  }, [isInView, end, duration])
  
  return <span ref={ref}>{count}{suffix}</span>
}

export function About() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })
  
  const stats = [
    { value: 15, suffix: '+', label: 'Años de experiencia' },
    { value: 5000, suffix: '+', label: 'Huéspedes felices' },
    { value: 4.8, suffix: '', label: 'Calificación promedio' },
  ]
  
  const features = [
    { icon: WifiHigh, label: 'WiFi Starlink', description: 'Internet de alta velocidad en toda la propiedad' },
    { icon: SunHorizon, label: 'Energía Solar 24h', description: 'Sistema eléctrico 100% sostenible' },
    { icon: Leaf, label: 'Eco-friendly', description: 'Certificación ambiental y prácticas sostenibles' },
  ]
  
  return (
    <section id="about" ref={ref} className="py-20 md:py-32 bg-secondary">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <img
              src="https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?w=800&q=80"
              alt="Vista del hotel"
              className="rounded-2xl shadow-2xl"
            />
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="space-y-6"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-foreground">
              Un Paraíso Escondido en el Caribe
            </h2>
            
            <p className="text-lg text-muted-foreground leading-relaxed">
              Hotel Bahía Capurganá es un refugio boutique donde la selva del Darién se encuentra con 
              las aguas cristalinas del Mar Caribe. Ofrecemos una experiencia única que combina confort 
              moderno con respeto profundo por el entorno natural.
            </p>
            
            <p className="text-lg text-muted-foreground leading-relaxed">
              Ubicados en una de las zonas más biodiversas de Colombia, nuestro compromiso con la 
              sostenibilidad y el ecoturismo nos distingue como líder en hospitalidad responsable.
            </p>
            
            <div className="grid grid-cols-3 gap-4 py-6">
              {features.map((feature, index) => (
                <motion.div
                  key={feature.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.4 + index * 0.1 }}
                  className="flex flex-col items-center text-center gap-2"
                >
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                    <feature.icon size={24} weight="bold" className="text-primary" />
                  </div>
                  <span className="text-sm font-semibold text-foreground">{feature.label}</span>
                </motion.div>
              ))}
            </div>
            
            <div className="grid grid-cols-3 gap-6 pt-6 border-t border-border">
              {stats.map((stat, index) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, scale: 0.5 }}
                  animate={isInView ? { opacity: 1, scale: 1 } : {}}
                  transition={{ duration: 0.5, delay: 0.6 + index * 0.1 }}
                  className="text-center"
                >
                  <div className="text-3xl md:text-4xl font-bold text-primary mb-1">
                    <AnimatedCounter end={stat.value} suffix={stat.suffix} />
                  </div>
                  <div className="text-sm text-muted-foreground">{stat.label}</div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
