import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Calendar } from '@/components/ui/calendar'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover'
import { Label } from '@/components/ui/label'
import { Calendar as CalendarIcon, Users, Minus, Plus, WhatsappLogo } from '@phosphor-icons/react'
import { useBookingStore } from '@/lib/booking-store'
import { format } from 'date-fns'
import { es } from 'date-fns/locale'

export function BookingWidget() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })
  
  const {
    checkIn,
    checkOut,
    adults,
    children,
    roomType,
    setCheckIn,
    setCheckOut,
    setAdults,
    setChildren,
    setRoomType,
    getTotalPrice,
    getWhatsAppMessage,
  } = useBookingStore()
  
  const totalPrice = getTotalPrice()
  const nights = checkIn && checkOut 
    ? Math.ceil((checkOut.getTime() - checkIn.getTime()) / (1000 * 60 * 60 * 24))
    : 0
  
  const handleWhatsAppBooking = () => {
    const message = getWhatsAppMessage()
    const phone = '573121234567'
    const url = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`
    window.open(url, '_blank')
  }
  
  const rooms = [
    { value: 'suite-caribena', label: 'Suite Caribeña - $350,000/noche' },
    { value: 'superior', label: 'Habitación Superior - $250,000/noche' },
    { value: 'eco', label: 'Cabaña Eco - $180,000/noche' },
    { value: 'familiar', label: 'Suite Familiar - $450,000/noche' },
  ]
  
  return (
    <section id="booking" ref={ref} className="py-20 md:py-32 bg-background">
      <div className="max-w-4xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <Card className="shadow-2xl border-2 border-primary/20">
            <CardHeader className="bg-primary/5">
              <CardTitle className="text-3xl text-center">Reserva tu Estadía</CardTitle>
            </CardHeader>
            
            <CardContent className="p-8 space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label>Fecha de llegada</Label>
                  <Popover>
                    <PopoverTrigger asChild>
                      <Button
                        variant="outline"
                        className="w-full justify-start text-left font-normal"
                      >
                        <CalendarIcon size={18} className="mr-2" />
                        {checkIn ? format(checkIn, 'PPP', { locale: es }) : 'Seleccionar fecha'}
                      </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0" align="start">
                      <Calendar
                        mode="single"
                        selected={checkIn}
                        onSelect={setCheckIn}
                        disabled={(date) => date < new Date()}
                        initialFocus
                      />
                    </PopoverContent>
                  </Popover>
                </div>
                
                <div className="space-y-2">
                  <Label>Fecha de salida</Label>
                  <Popover>
                    <PopoverTrigger asChild>
                      <Button
                        variant="outline"
                        className="w-full justify-start text-left font-normal"
                      >
                        <CalendarIcon size={18} className="mr-2" />
                        {checkOut ? format(checkOut, 'PPP', { locale: es }) : 'Seleccionar fecha'}
                      </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0" align="start">
                      <Calendar
                        mode="single"
                        selected={checkOut}
                        onSelect={setCheckOut}
                        disabled={(date) => !checkIn || date <= checkIn}
                        initialFocus
                      />
                    </PopoverContent>
                  </Popover>
                </div>
              </div>
              
              <div className="space-y-2">
                <Label>Tipo de habitación</Label>
                <Select value={roomType} onValueChange={setRoomType}>
                  <SelectTrigger>
                    <SelectValue placeholder="Selecciona una habitación" />
                  </SelectTrigger>
                  <SelectContent>
                    {rooms.map((room) => (
                      <SelectItem key={room.value} value={room.value}>
                        {room.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label>Adultos</Label>
                  <div className="flex items-center gap-3">
                    <Button
                      variant="outline"
                      size="icon"
                      onClick={() => setAdults(adults - 1)}
                      disabled={adults <= 1}
                    >
                      <Minus size={18} />
                    </Button>
                    <div className="flex-1 text-center font-semibold">{adults}</div>
                    <Button
                      variant="outline"
                      size="icon"
                      onClick={() => setAdults(adults + 1)}
                    >
                      <Plus size={18} />
                    </Button>
                  </div>
                </div>
                
                <div className="space-y-2">
                  <Label>Niños</Label>
                  <div className="flex items-center gap-3">
                    <Button
                      variant="outline"
                      size="icon"
                      onClick={() => setChildren(children - 1)}
                      disabled={children <= 0}
                    >
                      <Minus size={18} />
                    </Button>
                    <div className="flex-1 text-center font-semibold">{children}</div>
                    <Button
                      variant="outline"
                      size="icon"
                      onClick={() => setChildren(children + 1)}
                    >
                      <Plus size={18} />
                    </Button>
                  </div>
                </div>
              </div>
              
              {totalPrice > 0 && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.3 }}
                  className="bg-primary/10 rounded-lg p-6 space-y-2"
                >
                  <div className="flex justify-between items-center text-sm">
                    <span className="text-muted-foreground">Noches:</span>
                    <span className="font-semibold">{nights}</span>
                  </div>
                  <div className="flex justify-between items-center text-sm">
                    <span className="text-muted-foreground">Huéspedes:</span>
                    <span className="font-semibold">{adults + children}</span>
                  </div>
                  <div className="border-t border-primary/20 pt-2 mt-2">
                    <div className="flex justify-between items-center">
                      <span className="text-lg font-bold">Total:</span>
                      <span className="text-2xl font-bold text-primary">
                        ${totalPrice.toLocaleString('es-CO')} COP
                      </span>
                    </div>
                  </div>
                </motion.div>
              )}
              
              <Button
                className="w-full bg-green-600 hover:bg-green-700 text-white text-lg py-6"
                disabled={!checkIn || !checkOut}
                onClick={handleWhatsAppBooking}
              >
                <WhatsappLogo size={24} weight="fill" className="mr-2" />
                Reservar por WhatsApp
              </Button>
              
              <p className="text-xs text-center text-muted-foreground">
                Al continuar, serás redirigido a WhatsApp para confirmar tu reserva con nuestro equipo
              </p>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </section>
  )
}
