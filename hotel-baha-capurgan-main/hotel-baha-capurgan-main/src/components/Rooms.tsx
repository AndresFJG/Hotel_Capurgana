import { motion, useInView } from 'framer-motion'
import { useRef, useState } from 'react'
import { Card, CardContent, CardFooter, CardHeader } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog'
import { Users } from '@phosphor-icons/react'
import { rooms } from '@/lib/data'

export function Rooms() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })
  const [selectedRoom, setSelectedRoom] = useState<typeof rooms[0] | null>(null)
  
  return (
    <section id="rooms" ref={ref} className="py-20 md:py-32 bg-background">
      <div className="max-w-7xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Nuestras Habitaciones</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Espacios diseñados para tu comodidad, con vistas espectaculares y todas las amenidades
          </p>
        </motion.div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-8">
          {rooms.map((room, index) => (
            <motion.div
              key={room.id}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <Card className="overflow-hidden group cursor-pointer hover:shadow-2xl transition-all duration-300 hover:-translate-y-2">
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={room.image}
                    alt={room.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute top-4 right-4">
                    <Badge className="bg-primary text-white">
                      ${room.price.toLocaleString('es-CO')}/noche
                    </Badge>
                  </div>
                </div>
                
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <h3 className="text-2xl font-bold">{room.name}</h3>
                    <div className="flex items-center gap-1 text-muted-foreground">
                      <Users size={20} weight="fill" />
                      <span className="text-sm">{room.capacity}</span>
                    </div>
                  </div>
                </CardHeader>
                
                <CardContent>
                  <p className="text-muted-foreground mb-4">{room.description}</p>
                  
                  <div className="flex flex-wrap gap-2">
                    {room.amenities.slice(0, 3).map((amenity) => (
                      <Badge key={amenity} variant="secondary" className="text-xs">
                        {amenity}
                      </Badge>
                    ))}
                    {room.amenities.length > 3 && (
                      <Badge variant="secondary" className="text-xs">
                        +{room.amenities.length - 3} más
                      </Badge>
                    )}
                  </div>
                </CardContent>
                
                <CardFooter>
                  <Button 
                    className="w-full bg-primary hover:bg-primary/90"
                    onClick={() => setSelectedRoom(room)}
                  >
                    Ver más detalles
                  </Button>
                </CardFooter>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
      
      <Dialog open={!!selectedRoom} onOpenChange={() => setSelectedRoom(null)}>
        <DialogContent className="max-w-2xl">
          {selectedRoom && (
            <>
              <DialogHeader>
                <DialogTitle className="text-3xl">{selectedRoom.name}</DialogTitle>
                <DialogDescription className="text-lg">
                  ${selectedRoom.price.toLocaleString('es-CO')} COP por noche
                </DialogDescription>
              </DialogHeader>
              
              <div className="space-y-6">
                <img
                  src={selectedRoom.image}
                  alt={selectedRoom.name}
                  className="w-full h-64 object-cover rounded-lg"
                />
                
                <div>
                  <p className="text-muted-foreground mb-4">{selectedRoom.description}</p>
                  
                  <div className="flex items-center gap-2 mb-4 text-muted-foreground">
                    <Users size={20} weight="fill" />
                    <span>Capacidad: {selectedRoom.capacity} personas</span>
                  </div>
                  
                  <h4 className="font-semibold mb-2">Amenidades incluidas:</h4>
                  <div className="grid grid-cols-2 gap-2">
                    {selectedRoom.amenities.map((amenity) => (
                      <div key={amenity} className="flex items-center gap-2">
                        <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                        <span className="text-sm">{amenity}</span>
                      </div>
                    ))}
                  </div>
                </div>
                
                <Button 
                  className="w-full bg-primary hover:bg-primary/90"
                  onClick={() => {
                    setSelectedRoom(null)
                    document.getElementById('booking')?.scrollIntoView({ behavior: 'smooth' })
                  }}
                >
                  Reservar esta habitación
                </Button>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </section>
  )
}
