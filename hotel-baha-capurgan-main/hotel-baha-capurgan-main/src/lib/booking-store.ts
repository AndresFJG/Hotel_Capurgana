import { create } from 'zustand'

interface BookingState {
  checkIn: Date | undefined
  checkOut: Date | undefined
  adults: number
  children: number
  roomType: string
  setCheckIn: (date: Date | undefined) => void
  setCheckOut: (date: Date | undefined) => void
  setAdults: (count: number) => void
  setChildren: (count: number) => void
  setRoomType: (type: string) => void
  getTotalPrice: () => number
  getWhatsAppMessage: () => string
}

const roomPrices: Record<string, number> = {
  'suite-caribena': 350000,
  'superior': 250000,
  'eco': 180000,
  'familiar': 450000,
}

const roomNames: Record<string, string> = {
  'suite-caribena': 'Suite Caribeña',
  'superior': 'Habitación Superior',
  'eco': 'Cabaña Eco',
  'familiar': 'Suite Familiar',
}

export const useBookingStore = create<BookingState>((set, get) => ({
  checkIn: undefined,
  checkOut: undefined,
  adults: 2,
  children: 0,
  roomType: 'suite-caribena',
  
  setCheckIn: (date) => set({ checkIn: date }),
  setCheckOut: (date) => set({ checkOut: date }),
  setAdults: (count) => set({ adults: Math.max(1, count) }),
  setChildren: (count) => set({ children: Math.max(0, count) }),
  setRoomType: (type) => set({ roomType: type }),
  
  getTotalPrice: () => {
    const state = get()
    if (!state.checkIn || !state.checkOut) return 0
    
    const nights = Math.ceil((state.checkOut.getTime() - state.checkIn.getTime()) / (1000 * 60 * 60 * 24))
    const pricePerNight = roomPrices[state.roomType] || 0
    
    return nights * pricePerNight
  },
  
  getWhatsAppMessage: () => {
    const state = get()
    const totalPrice = state.getTotalPrice()
    const nights = state.checkIn && state.checkOut 
      ? Math.ceil((state.checkOut.getTime() - state.checkIn.getTime()) / (1000 * 60 * 60 * 24))
      : 0
    
    const checkInStr = state.checkIn?.toLocaleDateString('es-CO') || 'No seleccionada'
    const checkOutStr = state.checkOut?.toLocaleDateString('es-CO') || 'No seleccionada'
    
    return `Hola, me gustaría reservar en Hotel Bahía Capurganá:

📅 Check-in: ${checkInStr}
📅 Check-out: ${checkOutStr}
🛏️ Habitación: ${roomNames[state.roomType]}
👥 Huéspedes: ${state.adults} adulto(s), ${state.children} niño(s)
🌙 Noches: ${nights}
💰 Total: $${totalPrice.toLocaleString('es-CO')} COP

¿Tienen disponibilidad?`
  }
}))
