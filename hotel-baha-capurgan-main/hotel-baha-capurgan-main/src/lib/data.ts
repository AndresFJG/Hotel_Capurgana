export const rooms = [
  {
    id: 'suite-caribena',
    name: 'Suite Caribeña',
    price: 350000,
    capacity: 2,
    image: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=800&q=80',
    amenities: ['Vista al mar', 'Jacuzzi', 'Aire acondicionado', 'WiFi', 'Balcón privado'],
    description: 'Nuestra suite más lujosa con vistas panorámicas al Mar Caribe y jacuzzi privado.'
  },
  {
    id: 'superior',
    name: 'Habitación Superior',
    price: 250000,
    capacity: 2,
    image: 'https://images.unsplash.com/photo-1590490360182-c33d57733427?w=800&q=80',
    amenities: ['Balcón', 'Aire acondicionado', 'WiFi', 'Caja fuerte', 'Minibar'],
    description: 'Elegante habitación con balcón y todas las comodidades para una estadía perfecta.'
  },
  {
    id: 'eco',
    name: 'Cabaña Eco',
    price: 180000,
    capacity: 2,
    image: 'https://images.unsplash.com/photo-1618773928121-c32242e63f39?w=800&q=80',
    amenities: ['Ventilador', 'Jardín privado', 'WiFi', 'Estilo rústico', 'Ducha exterior'],
    description: 'Experiencia auténtica en armonía con la naturaleza, con jardín privado y estilo rústico.'
  },
  {
    id: 'familiar',
    name: 'Suite Familiar',
    price: 450000,
    capacity: 4,
    image: 'https://images.unsplash.com/photo-1566665797739-1674de7a421a?w=800&q=80',
    amenities: ['2 Habitaciones', 'Sala', 'Aire acondicionado', 'WiFi', 'Cocina pequeña', 'Balcón'],
    description: 'Amplia suite perfecta para familias, con dos habitaciones independientes y sala de estar.'
  }
]

export const experiences = [
  {
    id: 'snorkel',
    name: 'Snorkel en arrecifes',
    duration: '2 horas',
    price: 80000,
    level: 'Fácil',
    image: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=800&q=80',
    icon: 'Fish'
  },
  {
    id: 'trekking',
    name: 'Trekking Reserva El Cielo',
    duration: '4 horas',
    price: 120000,
    level: 'Medio',
    image: 'https://images.unsplash.com/photo-1551632811-561732d1e306?w=800&q=80',
    icon: 'Mountains'
  },
  {
    id: 'excursion',
    name: 'Excursión Sapzurro y La Miel',
    duration: 'Día completo',
    price: 150000,
    level: 'Fácil',
    image: 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=800&q=80',
    icon: 'Boat',
    includes: 'Incluye almuerzo'
  },
  {
    id: 'kayak',
    name: 'Kayak por manglares',
    duration: '2 horas',
    price: 60000,
    level: 'Fácil',
    image: 'https://images.unsplash.com/photo-1502680390469-be75c86b636f?w=800&q=80',
    icon: 'Waves'
  },
  {
    id: 'piscina',
    name: 'Tour Piscina de los Dioses',
    duration: '1 hora',
    price: 0,
    level: 'Fácil',
    image: 'https://images.unsplash.com/photo-1505142468610-359e7d316be0?w=800&q=80',
    icon: 'Sparkle',
    includes: 'Incluido en estadía'
  },
  {
    id: 'aves',
    name: 'Avistamiento de aves',
    duration: '3 horas',
    price: 100000,
    level: 'Fácil',
    image: 'https://images.unsplash.com/photo-1552728089-57bdde30beb3?w=800&q=80',
    icon: 'Bird'
  }
]

export const galleryImages = [
  {
    id: 1,
    src: 'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=800&q=80',
    category: 'hotel',
    alt: 'Exterior del hotel'
  },
  {
    id: 2,
    src: 'https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?w=800&q=80',
    category: 'playas',
    alt: 'Playa Capurganá'
  },
  {
    id: 3,
    src: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=800&q=80',
    category: 'naturaleza',
    alt: 'Arrecifes de coral'
  },
  {
    id: 4,
    src: 'https://images.unsplash.com/photo-1559339352-11d035aa65de?w=800&q=80',
    category: 'gastronomia',
    alt: 'Plato de mariscos'
  },
  {
    id: 5,
    src: 'https://images.unsplash.com/photo-1602002418082-a4443e081dd1?w=800&q=80',
    category: 'hotel',
    alt: 'Piscina del hotel'
  },
  {
    id: 6,
    src: 'https://images.unsplash.com/photo-1473186578172-c141e6798cf4?w=800&q=80',
    category: 'playas',
    alt: 'Atardecer caribeño'
  },
  {
    id: 7,
    src: 'https://images.unsplash.com/photo-1551632811-561732d1e306?w=800&q=80',
    category: 'naturaleza',
    alt: 'Selva tropical'
  },
  {
    id: 8,
    src: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=800&q=80',
    category: 'gastronomia',
    alt: 'Restaurante vista al mar'
  },
  {
    id: 9,
    src: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=800&q=80',
    category: 'hotel',
    alt: 'Habitación con vista'
  },
  {
    id: 10,
    src: 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=800&q=80',
    category: 'playas',
    alt: 'Costa caribeña'
  },
  {
    id: 11,
    src: 'https://images.unsplash.com/photo-1437622368342-7a3d73a34c8f?w=800&q=80',
    category: 'naturaleza',
    alt: 'Flora tropical'
  },
  {
    id: 12,
    src: 'https://images.unsplash.com/photo-1614332625892-1c4e0c68bb04?w=800&q=80',
    category: 'gastronomia',
    alt: 'Cóctel tropical'
  }
]

export const testimonials = [
  {
    id: 1,
    name: 'María González',
    country: 'Colombia',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Maria',
    rating: 5,
    text: 'Una experiencia inolvidable. El hotel combina perfectamente lujo y naturaleza. Las vistas son espectaculares y el personal muy atento.',
    date: 'Marzo 2024'
  },
  {
    id: 2,
    name: 'John Smith',
    country: 'Estados Unidos',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=John',
    rating: 5,
    text: 'Best eco-hotel I\'ve ever stayed at! The snorkeling tour was amazing and the food was exceptional. Highly recommend!',
    date: 'Febrero 2024'
  },
  {
    id: 3,
    name: 'Ana Martínez',
    country: 'Argentina',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Ana',
    rating: 5,
    text: 'Capurganá es un paraíso y este hotel lo hace aún mejor. Perfecto para desconectarse y disfrutar de la naturaleza con comodidad.',
    date: 'Enero 2024'
  },
  {
    id: 4,
    name: 'Pierre Dubois',
    country: 'Francia',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Pierre',
    rating: 5,
    text: 'Magnifique! L\'attention aux détails écologiques et le confort moderne se combinent parfaitement. La cuisine est excellente.',
    date: 'Diciembre 2023'
  },
  {
    id: 5,
    name: 'Laura Rodríguez',
    country: 'España',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Laura',
    rating: 5,
    text: 'El mejor lugar para unas vacaciones en familia. Las actividades para niños son geniales y las habitaciones muy espaciosas.',
    date: 'Noviembre 2023'
  }
]

export const menuItems = {
  desayuno: [
    'Frutas tropicales frescas',
    'Huevos al gusto con ingredientes orgánicos',
    'Arepas y pandebonos artesanales',
    'Café colombiano de origen',
    'Jugos naturales de frutas locales'
  ],
  almuerzo: [
    'Pargo rojo a la plancha',
    'Arroz con coco y patacones',
    'Ensalada de aguacate y tomate',
    'Ceviche de camarones',
    'Pasta con mariscos frescos'
  ],
  cena: [
    'Langosta caribeña',
    'Filete de atún sellado',
    'Risotto de mariscos',
    'Pollo orgánico a las hierbas',
    'Opciones vegetarianas disponibles'
  ],
  cocteles: [
    'Mojito de maracuyá',
    'Piña colada caribeña',
    'Margarita de mango',
    'Cóctel de lulo',
    'Caipirosca de frutas tropicales'
  ]
}
