import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet'
import { List, X } from '@phosphor-icons/react'
import { motion } from 'framer-motion'

const navLinks = [
  { label: 'Inicio', href: '#hero' },
  { label: 'Habitaciones', href: '#rooms' },
  { label: 'Experiencias', href: '#experiences' },
  { label: 'Restaurante', href: '#restaurant' },
  { label: 'Ubicación', href: '#location' },
  { label: 'Contacto', href: '#contact' },
]

export function Navigation() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 100)
    }
    
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])
  
  const scrollToSection = (href: string) => {
    const id = href.replace('#', '')
    const element = document.getElementById(id === 'hero' ? 'root' : id)
    
    if (id === 'hero') {
      window.scrollTo({ top: 0, behavior: 'smooth' })
    } else if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
    
    setOpen(false)
  }
  
  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled 
          ? 'bg-white/80 backdrop-blur-xl shadow-lg' 
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
        <button 
          onClick={() => scrollToSection('#hero')}
          className="flex items-center gap-2"
        >
          <div className={`text-2xl font-bold transition-colors ${
            scrolled ? 'text-primary' : 'text-white'
          }`}>
            Bahía Capurganá
          </div>
        </button>
        
        <div className="hidden md:flex items-center gap-6">
          {navLinks.map((link) => (
            <button
              key={link.href}
              onClick={() => scrollToSection(link.href)}
              className={`text-sm font-medium transition-colors hover:text-primary ${
                scrolled ? 'text-foreground' : 'text-white'
              }`}
            >
              {link.label}
            </button>
          ))}
          
          <Button 
            onClick={() => scrollToSection('#booking')}
            className="bg-primary hover:bg-primary/90 text-white"
          >
            Reservar
          </Button>
        </div>
        
        <Sheet open={open} onOpenChange={setOpen}>
          <SheetTrigger asChild className="md:hidden">
            <Button 
              variant="ghost" 
              size="icon"
              className={scrolled ? 'text-foreground' : 'text-white'}
            >
              <List size={24} weight="bold" />
            </Button>
          </SheetTrigger>
          <SheetContent side="right" className="w-full sm:w-80">
            <div className="flex flex-col gap-6 mt-8">
              {navLinks.map((link) => (
                <button
                  key={link.href}
                  onClick={() => scrollToSection(link.href)}
                  className="text-lg font-medium text-left hover:text-primary transition-colors"
                >
                  {link.label}
                </button>
              ))}
              
              <Button 
                onClick={() => scrollToSection('#booking')}
                className="bg-primary hover:bg-primary/90 text-white w-full mt-4"
              >
                Reservar
              </Button>
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </motion.nav>
  )
}
