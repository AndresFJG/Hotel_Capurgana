import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Airplane, Boat, MapPin, CloudSun } from '@phosphor-icons/react'

export function Location() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })
  
  const routes = [
    {
      icon: Airplane,
      title: 'Opción 1: Vuelo Directo',
      description: 'Vuelo charter desde Medellín a Capurganá',
      duration: '1 hora',
      details: 'La forma más rápida y cómoda'
    },
    {
      icon: Boat,
      title: 'Opción 2: Avión + Lancha',
      description: 'Vuelo a Apartadó + lancha desde Turbo',
      duration: '2 horas',
      details: 'Opción más económica con conexión marítima'
    },
    {
      icon: Boat,
      title: 'Opción 3: Lancha desde Necoclí',
      description: 'Transporte marítimo directo',
      duration: '1.5 horas',
      details: 'Experiencia escénica por el Caribe'
    }
  ]
  
  return (
    <section id="location" ref={ref} className="py-20 md:py-32 bg-secondary">
      <div className="max-w-7xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Cómo Llegar</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Capurganá, un paraíso escondido en el Caribe colombiano
          </p>
        </motion.div>
        
        <div className="grid lg:grid-cols-2 gap-8 mb-12">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="aspect-video rounded-2xl overflow-hidden shadow-xl mb-4">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15760.434343434343!2d-77.35!3d8.6333!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8e5a3e7e7e7e7e7e%3A0x1234567890abcdef!2sCapurgan%C3%A1%2C%20Acand%C3%AD%2C%20Choc%C3%B3%2C%20Colombia!5e0!3m2!1ses!2sco!4v1234567890123!5m2!1ses!2sco"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
            
            <Card>
              <CardContent className="p-6">
                <div className="flex items-start gap-3 mb-4">
                  <MapPin size={24} weight="fill" className="text-primary mt-1" />
                  <div>
                    <h4 className="font-semibold mb-1">Ubicación</h4>
                    <p className="text-sm text-muted-foreground">
                      Capurganá, Acandí, Chocó, Colombia<br />
                      Coordenadas: 8.6333° N, 77.3500° W
                    </p>
                  </div>
                </div>
                
                <div className="flex items-start gap-3">
                  <CloudSun size={24} weight="fill" className="text-primary mt-1" />
                  <div>
                    <h4 className="font-semibold mb-1">Clima</h4>
                    <p className="text-sm text-muted-foreground">
                      Tropical cálido, 26-30°C todo el año<br />
                      Temporada seca: Dic-Mar, Jul-Ago
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="space-y-4"
          >
            {routes.map((route, index) => (
              <motion.div
                key={route.title}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.4 + index * 0.1 }}
              >
                <Card className="hover:shadow-lg transition-shadow">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-3 text-lg">
                      <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                        <route.icon size={24} weight="bold" className="text-primary" />
                      </div>
                      <div>
                        <div>{route.title}</div>
                        <div className="text-sm font-normal text-muted-foreground">{route.duration}</div>
                      </div>
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="pt-0">
                    <p className="text-foreground mb-1">{route.description}</p>
                    <p className="text-sm text-muted-foreground italic">{route.details}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </div>
        
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.7 }}
        >
          <Card className="bg-primary/5 border-primary/20">
            <CardContent className="p-8 text-center">
              <h3 className="text-xl font-bold mb-4">¿Necesitas ayuda para organizar tu viaje?</h3>
              <p className="text-muted-foreground mb-4">
                Nuestro equipo puede ayudarte a coordinar tu transporte y hacer recomendaciones 
                basadas en tu ubicación y preferencias.
              </p>
              <p className="text-sm text-primary font-semibold">
                Contáctanos al reservar y te asesoramos sin costo adicional
              </p>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </section>
  )
}
