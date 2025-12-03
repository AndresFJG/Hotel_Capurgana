import { Button } from '@/components/ui/button'
import { CaretUp, InstagramLogo, FacebookLogo, WhatsappLogo, EnvelopeSimple, MapPin, Phone } from '@phosphor-icons/react'

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }
  
  const quickLinks = [
    { label: 'Habitaciones', href: '#rooms' },
    { label: 'Experiencias', href: '#experiences' },
    { label: 'Restaurante', href: '#restaurant' },
    { label: 'Galería', href: '#gallery' },
    { label: 'Ubicación', href: '#location' },
    { label: 'Contacto', href: '#contact' }
  ]
  
  const handleLinkClick = (href: string) => {
    const id = href.replace('#', '')
    const element = document.getElementById(id)
    element?.scrollIntoView({ behavior: 'smooth' })
  }
  
  return (
    <footer className="bg-foreground text-white py-16">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          <div>
            <h3 className="text-2xl font-bold mb-4">Bahía Capurganá</h3>
            <p className="text-white/70 mb-4 text-sm leading-relaxed">
              Hotel boutique ecológico en el corazón del Caribe colombiano. 
              Donde la selva se encuentra con el mar.
            </p>
            <div className="flex gap-3">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-primary transition-colors"
              >
                <InstagramLogo size={20} weight="bold" />
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-primary transition-colors"
              >
                <FacebookLogo size={20} weight="bold" />
              </a>
              <a
                href="https://wa.me/573121234567"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-primary transition-colors"
              >
                <WhatsappLogo size={20} weight="bold" />
              </a>
            </div>
          </div>
          
          <div>
            <h4 className="font-bold mb-4">Enlaces rápidos</h4>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <button
                    onClick={() => handleLinkClick(link.href)}
                    className="text-white/70 hover:text-white transition-colors text-sm"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>
          
          <div>
            <h4 className="font-bold mb-4">Contacto</h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-2 text-sm">
                <WhatsappLogo size={18} weight="bold" className="mt-0.5 flex-shrink-0" />
                <a href="https://wa.me/573121234567" className="text-white/70 hover:text-white transition-colors">
                  +57 312 123 4567
                </a>
              </li>
              <li className="flex items-start gap-2 text-sm">
                <EnvelopeSimple size={18} weight="bold" className="mt-0.5 flex-shrink-0" />
                <a href="mailto:reservas@hotelbahiacapurgana.com" className="text-white/70 hover:text-white transition-colors break-all">
                  reservas@hotelbahiacapurgana.com
                </a>
              </li>
              <li className="flex items-start gap-2 text-sm">
                <MapPin size={18} weight="bold" className="mt-0.5 flex-shrink-0" />
                <span className="text-white/70">
                  Capurganá, Acandí<br />Chocó, Colombia
                </span>
              </li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-bold mb-4">Certificaciones</h4>
            <div className="space-y-3">
              <div className="bg-white/10 rounded-lg p-3">
                <p className="text-xs font-semibold mb-1">RNT</p>
                <p className="text-xs text-white/70">Registro Nacional de Turismo</p>
              </div>
              <div className="bg-white/10 rounded-lg p-3">
                <p className="text-xs font-semibold mb-1">Sello Eco</p>
                <p className="text-xs text-white/70">Certificación Ambiental</p>
              </div>
            </div>
          </div>
        </div>
        
        <div className="border-t border-white/20 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-white/70 text-center md:text-left">
            © 2025 Hotel Bahía Capurganá. Todos los derechos reservados.
          </p>
          
          <Button
            onClick={scrollToTop}
            variant="ghost"
            size="sm"
            className="text-white hover:bg-white/10 gap-2"
          >
            Volver arriba
            <CaretUp size={16} weight="bold" />
          </Button>
        </div>
      </div>
    </footer>
  )
}
