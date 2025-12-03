import { motion, useInView } from 'framer-motion'
import { useRef, useState } from 'react'
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Dialog, DialogContent } from '@/components/ui/dialog'
import { X, CaretLeft, CaretRight } from '@phosphor-icons/react'
import { galleryImages } from '@/lib/data'
import { Button } from '@/components/ui/button'

export function Gallery() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })
  const [activeCategory, setActiveCategory] = useState('hotel')
  const [lightboxImage, setLightboxImage] = useState<number | null>(null)
  
  const categories = [
    { value: 'hotel', label: 'Hotel' },
    { value: 'playas', label: 'Playas' },
    { value: 'naturaleza', label: 'Naturaleza' },
    { value: 'gastronomia', label: 'Gastronomía' },
  ]
  
  const filteredImages = galleryImages.filter(
    (img) => img.category === activeCategory
  )
  
  const allImages = galleryImages
  
  const openLightbox = (imageId: number) => {
    setLightboxImage(imageId)
  }
  
  const closeLightbox = () => {
    setLightboxImage(null)
  }
  
  const navigateLightbox = (direction: 'prev' | 'next') => {
    if (lightboxImage === null) return
    
    const currentIndex = allImages.findIndex((img) => img.id === lightboxImage)
    let newIndex = direction === 'next' ? currentIndex + 1 : currentIndex - 1
    
    if (newIndex >= allImages.length) newIndex = 0
    if (newIndex < 0) newIndex = allImages.length - 1
    
    setLightboxImage(allImages[newIndex].id)
  }
  
  const currentImage = allImages.find((img) => img.id === lightboxImage)
  
  return (
    <section id="gallery" ref={ref} className="py-20 md:py-32 bg-secondary">
      <div className="max-w-7xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Galería</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-8">
            Descubre la belleza de Capurganá y nuestras instalaciones
          </p>
          
          <Tabs value={activeCategory} onValueChange={setActiveCategory} className="inline-block">
            <TabsList className="bg-white">
              {categories.map((category) => (
                <TabsTrigger key={category.value} value={category.value}>
                  {category.label}
                </TabsTrigger>
              ))}
            </TabsList>
          </Tabs>
        </motion.div>
        
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="masonry-grid"
        >
          {filteredImages.map((image, index) => (
            <motion.div
              key={image.id}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.5, delay: index * 0.05 }}
              className="relative group cursor-pointer overflow-hidden rounded-xl"
              onClick={() => openLightbox(image.id)}
            >
              <img
                src={image.src}
                alt={image.alt}
                className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-500"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                <span className="text-white text-sm font-medium">Ver imagen</span>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
      
      <Dialog open={lightboxImage !== null} onOpenChange={closeLightbox}>
        <DialogContent className="max-w-4xl p-0 bg-black border-none">
          {currentImage && (
            <div className="relative">
              <Button
                variant="ghost"
                size="icon"
                className="absolute top-4 right-4 z-10 text-white hover:bg-white/20"
                onClick={closeLightbox}
              >
                <X size={24} weight="bold" />
              </Button>
              
              <Button
                variant="ghost"
                size="icon"
                className="absolute left-4 top-1/2 -translate-y-1/2 z-10 text-white hover:bg-white/20"
                onClick={() => navigateLightbox('prev')}
              >
                <CaretLeft size={32} weight="bold" />
              </Button>
              
              <Button
                variant="ghost"
                size="icon"
                className="absolute right-4 top-1/2 -translate-y-1/2 z-10 text-white hover:bg-white/20"
                onClick={() => navigateLightbox('next')}
              >
                <CaretRight size={32} weight="bold" />
              </Button>
              
              <img
                src={currentImage.src}
                alt={currentImage.alt}
                className="w-full h-auto max-h-[85vh] object-contain"
              />
              
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-6">
                <p className="text-white text-center">{currentImage.alt}</p>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </section>
  )
}
