import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Phone, ChevronDown } from 'lucide-react';
import { Button } from '../ui/Base';
import { services } from '../../data/services';

export function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileServiciosOpen, setMobileServiciosOpen] = useState(false);
  const [mobileZonasOpen, setMobileZonasOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
    setMobileServiciosOpen(false);
    setMobileZonasOpen(false);
  }, [location]);

  return (
    <>
      <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-white/90 backdrop-blur-md shadow-sm py-2' : 'bg-[#F2F2F2] py-3'}`}>
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-3">
            <div className="w-10 h-10 bg-brand flex items-center justify-center rounded-sm shrink-0">
              <span className="text-white font-display font-bold text-lg tracking-tighter">AL</span>
            </div>
            <span className="text-2xl font-display font-bold tracking-normal text-ink">
              Arqui<span className="text-brand">Licencia</span>
            </span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8">
            <Link to="/" className="text-xs font-bold uppercase tracking-widest hover:text-brand transition-colors">Inicio</Link>
            <div className="group relative">
              <button className="text-xs font-bold uppercase tracking-widest hover:text-brand transition-colors py-2 flex items-center gap-1">
                Servicios
              </button>
              <div className="absolute top-full -left-4 bg-white shadow-2xl border border-gray-100 p-6 rounded-sm min-w-[280px] opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all -translate-y-2 group-hover:translate-y-0">
                <div className="grid gap-4">
                  {services.map(s => (
                    <Link key={s.id} to={`/servicios/${s.slug}`} className="block border-l-2 border-transparent hover:border-brand pl-3 py-1 text-xs font-bold uppercase tracking-wider text-gray-500 hover:text-brand transition-all">
                      {s.title}
                    </Link>
                  ))}
                </div>
              </div>
            </div>
            <div className="group relative">
              <button className="text-xs font-bold uppercase tracking-widest hover:text-brand transition-colors py-2 flex items-center gap-1">
                Zonas
              </button>
              <div className="absolute top-full -left-4 bg-white shadow-2xl border border-gray-100 p-6 rounded-sm min-w-[200px] opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all -translate-y-2 group-hover:translate-y-0">
                <div className="grid gap-4">
                  {['Madrid', 'Castilla y León', 'Cantabria', 'Castilla-La Mancha'].map(zona => (
                    <Link key={zona} to={`/zonas/${zona.toLowerCase().replace(/ /g, '-')}`} className="block border-l-2 border-transparent hover:border-brand pl-3 py-1 text-xs font-bold uppercase tracking-wider text-gray-500 hover:text-brand transition-all">
                      {zona}
                    </Link>
                  ))}
                </div>
              </div>
            </div>
            <Link to="/blog" className="text-xs font-bold uppercase tracking-widest hover:text-brand transition-colors">Blog</Link>
            <Link to="/contacto">
              <Button size="sm" className="px-8 h-10 text-[12px] uppercase font-bold tracking-[0.2em]">Contacto</Button>
            </Link>
          </nav>

          {/* Mobile Toggle */}
          <button className="md:hidden p-2 text-ink hover:text-brand transition-colors" onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </header>

      {/* Mobile Nav - Placed outside search for pure viewport positioning to avoid backdrop-blur container limitations */}
      <div 
        className={`md:hidden fixed inset-x-0 bg-white z-40 transition-all duration-300 overflow-y-auto pb-24 border-t border-gray-100/50 [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none] ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        } ${
          isScrolled ? 'top-[56px] h-[calc(100vh-56px)]' : 'top-[64px] h-[calc(100vh-64px)]'
        }`}
      >
        <div className="flex flex-col p-8 gap-6">
          {/* Main Category: Inicio */}
          <Link to="/" className="text-xs font-bold uppercase tracking-widest text-ink hover:text-brand transition-colors py-1">
            Inicio
          </Link>

          {/* Main Category: Servicios Accordion */}
          <div className="space-y-4">
            <button 
              onClick={() => setMobileServiciosOpen(!mobileServiciosOpen)} 
              className={`text-xs font-bold uppercase tracking-widest flex items-center justify-between w-full transition-colors ${mobileServiciosOpen ? 'text-brand' : 'text-ink'}`}
            >
              <span>Servicios</span>
              <ChevronDown size={14} className={`transition-transform duration-300 ${mobileServiciosOpen ? 'rotate-180 text-brand' : 'text-gray-400'}`} />
            </button>
            <div className={`transition-all duration-300 ease-in-out overflow-hidden ${mobileServiciosOpen ? 'max-h-[500px] opacity-100' : 'max-h-0 opacity-0'}`}>
              <div className="flex flex-col gap-3 pl-3 border-l-2 border-brand/20">
                {services.map(s => (
                  <Link key={s.id} to={`/servicios/${s.slug}`} className="text-xs font-bold uppercase tracking-wider text-gray-500 hover:text-brand transition-colors py-1">
                    {s.title}
                  </Link>
                ))}
              </div>
            </div>
          </div>

          {/* Main Category: Zonas Accordion */}
          <div className="space-y-4">
            <button 
              onClick={() => setMobileZonasOpen(!mobileZonasOpen)} 
              className={`text-xs font-bold uppercase tracking-widest flex items-center justify-between w-full transition-colors ${mobileZonasOpen ? 'text-brand' : 'text-ink'}`}
            >
              <span>Zonas</span>
              <ChevronDown size={14} className={`transition-transform duration-300 ${mobileZonasOpen ? 'rotate-180 text-brand' : 'text-gray-400'}`} />
            </button>
            <div className={`transition-all duration-300 ease-in-out overflow-hidden ${mobileZonasOpen ? 'max-h-[500px] opacity-100' : 'max-h-0 opacity-0'}`}>
              <div className="flex flex-col gap-3 pl-3 border-l-2 border-brand/20">
                {[
                  { name: 'Madrid', slug: 'madrid' },
                  { name: 'Segovia', slug: 'segovia' },
                  { name: 'Castilla y León', slug: 'castilla-y-león' },
                  { name: 'Cantabria', slug: 'cantabria' },
                  { name: 'Castilla-La Mancha', slug: 'castilla-la-mancha' }
                ].map(z => (
                  <Link key={z.slug} to={`/zonas/${z.slug}`} className="text-xs font-bold uppercase tracking-wider text-gray-500 hover:text-brand transition-colors py-1">
                    {z.name}
                  </Link>
                ))}
              </div>
            </div>
          </div>

          {/* Main Category: Blog */}
          <Link to="/blog" className="text-xs font-bold uppercase tracking-widest text-ink hover:text-brand transition-colors py-1">
            Blog
          </Link>
          
          <Link to="/contacto" className="mt-4 self-start">
            <Button className="w-fit h-11 text-[12px] uppercase font-bold tracking-[0.2em] !justify-start px-4" size="sm">
              CONTACTO
            </Button>
          </Link>
        </div>
      </div>
    </>
  );
}
