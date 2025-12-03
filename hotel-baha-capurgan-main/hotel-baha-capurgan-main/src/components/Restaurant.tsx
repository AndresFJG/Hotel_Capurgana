import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Card, CardContent } from '@/components/ui/card'
import { Clock } from '@phosphor-icons/react'
import { menuItems } from '@/lib/data'

export function Restaurant() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })
  
  const highlights = [
    'Cocina fusión colombiana-italiana',
    'Mariscos frescos del día',
    'Opciones vegetarianas y veganas',
  ]
  
  const schedules = [
    { meal: 'Desayuno', time: '7:00 AM - 10:00 AM' },
    { meal: 'Almuerzo', time: '12:00 PM - 3:00 PM' },
    { meal: 'Cena', time: '6:00 PM - 10:00 PM' },
  ]
  
  return (
    <section id="restaurant" ref={ref} className="py-20 md:py-32 bg-secondary">
      <div className="max-w-7xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Restaurante</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Sabores del Caribe con influencia mediterránea
          </p>
        </motion.div>
        
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={isInView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mb-12"
        >
          <div className="relative h-80 rounded-2xl overflow-hidden mb-8">
            <img
              src="https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=1200&q=80"
              alt="Restaurante con vista al mar"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
          </div>
          
          <div className="grid md:grid-cols-3 gap-6 mb-8">
            {highlights.map((highlight, index) => (
              <motion.div
                key={highlight}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }}
              >
                <Card>
                  <CardContent className="p-6 text-center">
                    <p className="font-semibold text-foreground">{highlight}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </motion.div>
        
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <Tabs defaultValue="desayuno" className="w-full">
            <TabsList className="grid w-full grid-cols-4 mb-8 bg-white">
              <TabsTrigger value="desayuno">Desayuno</TabsTrigger>
              <TabsTrigger value="almuerzo">Almuerzo</TabsTrigger>
              <TabsTrigger value="cena">Cena</TabsTrigger>
              <TabsTrigger value="cocteles">Cócteles</TabsTrigger>
            </TabsList>
            
            {Object.entries(menuItems).map(([key, items]) => (
              <TabsContent key={key} value={key}>
                <Card>
                  <CardContent className="p-8">
                    <div className="grid md:grid-cols-2 gap-4">
                      {items.map((item, index) => (
                        <motion.div
                          key={item}
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ duration: 0.3, delay: index * 0.05 }}
                          className="flex items-start gap-3"
                        >
                          <div className="w-2 h-2 rounded-full bg-primary mt-2 flex-shrink-0" />
                          <p className="text-foreground">{item}</p>
                        </motion.div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
            ))}
          </Tabs>
        </motion.div>
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="mt-12"
        >
          <Card className="bg-primary/5 border-primary/20">
            <CardContent className="p-8">
              <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
                <Clock size={24} weight="bold" className="text-primary" />
                Horarios de atención
              </h3>
              <div className="grid md:grid-cols-3 gap-6">
                {schedules.map((schedule) => (
                  <div key={schedule.meal} className="text-center">
                    <p className="font-semibold text-foreground mb-1">{schedule.meal}</p>
                    <p className="text-sm text-muted-foreground">{schedule.time}</p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </section>
  )
}
