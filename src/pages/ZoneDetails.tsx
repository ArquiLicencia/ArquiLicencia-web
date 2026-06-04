import { useParams, Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowRight, Home as HomeIcon, Store, RefreshCw, Layers, MessageCircle, Trees } from 'lucide-react';
import { Section, Button } from '../components/ui/Base';
import { services } from '../data/services';
import { blogPosts } from '../data/blog';
import { zones } from '../data/zones';
import { useState } from 'react';
import { trackFormSubmit } from '../lib/gtm';

const SegregacionIcon = ({ size = 30 }: { size?: number }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.5"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <rect x="7" y="4" width="10" height="16" />
    <line x1="3" y1="12" x2="21" y2="12" />
  </svg>
);

export function ZoneDetails() {
  const { slug } = useParams();
  const zone = zones.find(z => z.slug === slug);
  const [formData, setFormData] = useState({
    nombre: '',
    telefono: '',
    email: '',
    mensaje: ''
  });

  if (!zone) {
    return (
      <Section className="pt-32 text-center h-[60vh] flex flex-col items-center justify-center">
        <h1 className="text-4xl font-display mb-4">Zona no encontrada</h1>
        <Link to="/">
          <Button variant="outline">Volver al inicio</Button>
        </Link>
      </Section>
    );
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    trackFormSubmit();
    alert('Mensaje recibido. Nos pondremos en contacto con usted en breve.');
    setFormData({ nombre: '', telefono: '', email: '', mensaje: '' });
  };

  const phone = '34638521546';
  const waUrl = `https://wa.me/${phone}?text=Hola ArquiLicencia, necesito información sobre servicios en ${zone.category}.`;

  // Filter posts by category matching the zone name
  const relatedPosts = blogPosts.filter(post => 
    post.categories.includes(zone.category)
  );

  return (
    <div className="pt-0">
      {/* 1. FIRST SECTION (HERO BLOCK) - Same style as ServiceDetails Hero */}
      <section className="relative pt-24 pb-16 md:pt-36 md:pb-20 bg-white overflow-hidden border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10 text-left">
          <motion.div 
             initial={{ opacity: 0, y: 10 }}
             animate={{ opacity: 1, y: 0 }}
             transition={{ duration: 0.6 }}
          >
            <div className="text-[11px] md:text-sm font-bold uppercase tracking-[0.2em] text-brand mb-4">
              {zone.heroSubtitle}
            </div>
            <h1 className="text-4xl md:text-6xl font-display font-bold leading-[1.1] mb-6 tracking-tight text-ink max-w-4xl">
              {zone.title}
            </h1>
            <p className="text-base md:text-lg text-gray-500 max-w-2xl leading-relaxed font-light mb-10 mx-0">
              {zone.description}
            </p>
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6 justify-start">
              <Link to="/contacto">
                <Button size="lg" className="h-14 px-10 text-sm uppercase tracking-widest font-bold">
                  CONSULTA TU CASO
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 2. SECOND SECTION - Same as Second Block of Home (Service Grid) */}
      <Section id="servicios" className="pt-16 pb-16 bg-[#F2F2F2]">
        <div className="flex flex-col gap-6 max-w-7xl mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((s, i) => (
              <motion.div
                key={s.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ scale: 1.03 }}
                className="group p-5 md:p-8 bg-white border border-gray-200 rounded-sm flex flex-col justify-between shadow-sm hover:shadow-xl transition-all min-h-[220px] md:min-h-[320px]"
              >
                <div>
                  <div className="mb-3 md:mb-6 text-brand">
                    {s.id === 'vut' && <HomeIcon size={30} strokeWidth={1.5} />}
                    {s.id === 'actividad' && <Store size={30} strokeWidth={1.5} />}
                    {s.id === 'cambio-uso' && <RefreshCw size={30} strokeWidth={1.5} />}
                    {s.id === 'agrupacion' && <Layers size={30} strokeWidth={1.5} />}
                    {s.id === 'segregacion' && <SegregacionIcon size={30} />}
                    {s.id === 'apartamentos-rurales' && <Trees size={30} strokeWidth={1.5} />}
                  </div>
                  <h3 className="text-xl font-bold mb-2 md:mb-3 uppercase tracking-tight leading-tight">{s.title}</h3>
                  <p className="text-gray-500 text-sm mb-3 md:mb-6 leading-relaxed">
                    {s.shortDescription}
                  </p>
                </div>
                <Link to={`/servicios/${s.slug}`} className="text-[12px] uppercase font-bold tracking-[0.2em] text-brand flex items-center gap-2 mt-auto">
                  más información <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </Section>

      {/* 3. THIRD SECTION (RELATED BLOG ARTICLES) - Same as Fourth block of ServiceDetails */}
      <Section className="bg-[#F2F2F2] py-20">
        <div className="max-w-4xl mx-auto">
          <div className="bg-white p-12 border border-gray-100 rounded-sm shadow-sm mb-12">
            <h2 className="text-xl font-bold mb-6 uppercase tracking-widest">Información detallada en {zone.category}</h2>
            <p className="text-gray-600 text-sm leading-relaxed mb-8">
              Contar con una documentación técnica rigurosa en {zone.category} es el primer paso para garantizar el éxito de tu proyecto. En ArquiLicencia nos encargamos de que cada plano, memoria y cálculo cumpla estrictamente con la normativa vigente aplicada a tu ubicación.
            </p>
            
            {relatedPosts.length > 0 ? (
              <div className="pt-8 border-t border-gray-100">
                <h3 className="text-xs font-bold mb-6 uppercase tracking-widest text-brand">Artículos relacionados del Blog</h3>
                <div className="grid grid-cols-1 gap-4">
                  {relatedPosts.map(post => (
                    <Link key={post.id} to={`/blog/${post.slug}`} className="group block p-6 bg-gray-50 border border-gray-100 rounded-sm hover:border-brand hover:shadow-md transition-all">
                      <span className="text-sm font-bold text-ink group-hover:text-brand transition-colors uppercase tracking-tight">{post.title}</span>
                    </Link>
                  ))}
                </div>
              </div>
            ) : (
              <p className="text-sm text-gray-400 italic">No hay artículos específicos para esta zona en este momento.</p>
            )}
          </div>
        </div>
      </Section>

      {/* 4. FOURTH SECTION (CONTACT BLOCK) - Same as Home/ServiceDetails */}
      <section className="flex flex-col lg:flex-row border-y border-gray-100">
        {/* WhatsApp Side */}
        <div className="w-full lg:w-1/2 bg-[#dae7e7] text-ink p-12 md:p-24 flex flex-col justify-center items-center text-center">
          <MessageCircle size={56} className="text-brand mb-8" />
          <h2 className="text-xl font-bold mb-8 uppercase tracking-widest text-ink">Consúltanos por WhatsApp</h2>
          <p className="text-gray-500 mb-10 max-w-xs text-sm uppercase tracking-widest leading-relaxed font-medium">
            Atención profesional rápida para resolver tus dudas técnicas hoy mismo.
          </p>
          <a href={waUrl} target="_blank" rel="noopener noreferrer" className="w-full sm:w-auto">
             <Button variant="primary" size="lg" className="w-full sm:w-auto h-14 px-12 bg-brand hover:bg-brand-dark border-none uppercase tracking-widest text-xs font-bold">
               Escríbenos por WhatsApp
             </Button>
          </a>
        </div>
        
        {/* Form Side */}
        <div className="w-full lg:w-1/2 bg-white p-12 md:p-24 flex flex-col justify-center">
           <h3 className="text-xl font-bold mb-8 uppercase tracking-widest text-ink text-center md:text-left">O completa el formulario</h3>
           <form onSubmit={handleSubmit} className="space-y-4">
              <input 
                placeholder="Nombre"
                className="w-full p-4 bg-gray-50 border border-gray-100 outline-none focus:border-brand transition-colors text-sm rounded-sm"
                value={formData.nombre}
                onChange={e => setFormData({...formData, nombre: e.target.value})}
                required
              />
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <input 
                  placeholder="Teléfono"
                  className="w-full p-4 bg-gray-50 border border-gray-100 outline-none focus:border-brand transition-colors text-sm rounded-sm"
                  value={formData.telefono}
                  onChange={e => setFormData({...formData, telefono: e.target.value})}
                  required
                />
                <input 
                  placeholder="Email"
                  type="email"
                  className="w-full p-4 bg-gray-50 border border-gray-100 outline-none focus:border-brand transition-colors text-sm rounded-sm"
                  value={formData.email}
                  onChange={e => setFormData({...formData, email: e.target.value})}
                  required
                />
              </div>
              <textarea 
                placeholder="Detalles sobre tus casos o consulta técnica..."
                rows={4}
                className="w-full p-4 bg-gray-50 border border-gray-100 outline-none focus:border-brand transition-colors text-sm resize-none rounded-sm"
                value={formData.mensaje}
                onChange={e => setFormData({...formData, mensaje: e.target.value})}
                required
              />
              <Button type="submit" className="w-full h-14 uppercase tracking-widest text-xs font-bold">Enviar Consulta</Button>
           </form>
        </div>
      </section>

      {/* Subtle Disclaimer */}
      <div className="bg-white py-16 px-6">
         <div className="max-w-4xl mx-auto text-center">
            <p className="text-[10px] text-gray-400 uppercase tracking-[0.2em] leading-relaxed max-w-3xl mx-auto font-medium">
              Nota técnica: ArquiLicencia redacta exclusivamente la documentación técnica (memorias y planos) según normativa vigente. La presentación y tramitación administrativa ante los organismos públicos corre a cargo del cliente o su gestoría.
            </p>
         </div>
      </div>
    </div>
  );
}
