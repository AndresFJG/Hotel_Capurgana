import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Clock, CurrencyCircleDollar, Fish, Mountains, Boat, Waves, Sparkle, Bird } from '@phosphor-icons/react'
import { experiences } from '@/lib/data'

const iconMap: Record<string, any> = {
  Fish,
  Mountains,
  Boat,
  Waves,
  Sparkle,
  Bird,
}

export function Experiences() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })
  
  const getLevelColor = (level: string) => {
    switch (level) {
      case 'Fácil':
        return 'bg-green-100 text-green-700'
      case 'Medio':
        return 'bg-yellow-100 text-yellow-700'
      case 'Difícil':
        return 'bg-red-100 text-red-700'
      default:
        return 'bg-gray-100 text-gray-700'
    }
  }
  
  return (
    <section id="experiences" ref={ref} className="py-20 md:py-32 bg-background">
      <div className="max-w-7xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Experiencias Únicas</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Aventuras y actividades para conectar con la naturaleza del Caribe colombiano
          </p>
        </motion.div>
        
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="relative"
        >
          <div className="flex gap-6 overflow-x-auto pb-6 scroll-snap-x hide-scrollbar">
            {experiences.map((experience, index) => {
              const Icon = iconMap[experience.icon]
              
              return (
                <motion.div
                  key={experience.id}
                  initial={{ opacity: 0, x: 50 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="flex-shrink-0 w-80 scroll-snap-center"
                >
                  <Card className="overflow-hidden h-full group hover:shadow-2xl transition-all duration-300 hover:-translate-y-1">
                    <div className="relative h-48">
                      <img
                        src={experience.image}
                        alt={experience.name}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />
                      
                      <div className="absolute top-4 left-4">
                        <div className="w-12 h-12 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center">
                          {Icon && <Icon size={24} weight="bold" className="text-white" />}
                        </div>
                      </div>
                      
                      <div className="absolute bottom-4 left-4 right-4">
                        <h3 className="text-xl font-bold text-white mb-1">{experience.name}</h3>
                      </div>
                    </div>
                    
                    <div className="p-6 space-y-4">
                      <div className="flex items-center gap-4 text-sm">
                        <div className="flex items-center gap-2 text-muted-foreground">
                          <Clock size={18} weight="bold" />
                          <span>{experience.duration}</span>
                        </div>
                        
                        <Badge className={getLevelColor(experience.level)}>
                          {experience.level}
                        </Badge>
                      </div>
                      
                      <div className="flex items-center gap-2">
                        <CurrencyCircleDollar size={20} weight="bold" className="text-primary" />
                        <span className="text-lg font-bold text-primary">
                          {experience.price === 0 ? 'Incluido' : `$${experience.price.toLocaleString('es-CO')}`}
                        </span>
                      </div>
                      
                      {experience.includes && (
                        <p className="text-sm text-muted-foreground italic">
                          {experience.includes}
                        </p>
                      )}
                    </div>
                  </Card>
                </motion.div>
              )
            })}
          </div>
        </motion.div>
      </div>
      
      <style>{`
        .hide-scrollbar {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
        .hide-scrollbar::-webkit-scrollbar {
          display: none;
        }
      `}</style>
    </section>
  )
}
