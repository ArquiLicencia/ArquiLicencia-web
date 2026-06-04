import { useState, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { Calendar, Tag, ArrowRight, MessageCircle } from 'lucide-react';
import { Section, Button } from '../components/ui/Base';
import { blogPosts } from '../data/blog';
import { trackFormSubmit } from '../lib/gtm';

const ALL_CATEGORIES = [
  'Todos',
  'VUT', 'Licencias de actividad', 'Cambios de uso', 'Segregaciones', 'Agrupaciones', 'APARTAMENTOS RURALES',
  'Normativa',
  'Madrid', 'Segovia', 'Castilla y León', 'Cantabria', 'Castilla-La Mancha'
];

export function BlogList() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialCategory = searchParams.get('filter') || 'Todos';
  const [activeCategory, setActiveCategory] = useState(initialCategory);
  const [formData, setFormData] = useState({
    nombre: '',
    telefono: '',
    email: '',
    mensaje: ''
  });

  useEffect(() => {
    const cat = searchParams.get('filter');
    if (cat && ALL_CATEGORIES.some(c => c.toUpperCase() === cat.toUpperCase())) {
      const matchedCat = ALL_CATEGORIES.find(c => c.toUpperCase() === cat.toUpperCase()) || 'Todos';
      setActiveCategory(matchedCat);
    } else if (!cat) {
      setActiveCategory('Todos');
    }
  }, [searchParams]);

  const handleCategoryChange = (cat: string) => {
    // If the category matches a defined category case-insensitively, set it to the defined one's exact casing
    const matched = ALL_CATEGORIES.find(c => c.toUpperCase() === cat.toUpperCase()) || cat;
    setActiveCategory(matched);
    if (matched === 'Todos') {
      setSearchParams({});
    } else {
      setSearchParams({ filter: matched });
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    trackFormSubmit();
    alert('Mensaje recibido. Nos pondremos en contacto con usted en breve.');
    setFormData({ nombre: '', telefono: '', email: '', mensaje: '' });
  };

  const phone = '34638521546';
  const waUrl = `https://wa.me/${phone}?text=Hola ArquiLicencia, necesito información sobre trámites administrativos.`;

  const filteredPosts = activeCategory === 'Todos' 
    ? blogPosts 
    : blogPosts.filter(post => 
        post.categories.some(cat => cat.toUpperCase() === activeCategory.toUpperCase())
      );

  const formatDate = (dateStr: string) => {
    if (!dateStr || !dateStr.includes('-')) return dateStr;
    const parts = dateStr.split('-');
    if (parts.length === 3) {
      const [year, month, day] = parts;
      return `${day}/${month}/${year}`;
    }
    return dateStr;
  };

  return (
    <div className="pt-0">
      {/* Blog Hero - Matched to Service Details / Home Hero Style */}
      <section className="relative pt-32 pb-20 md:pt-40 md:pb-24 bg-white overflow-hidden border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10 text-left">
          <motion.div 
             initial={{ opacity: 0, y: 10 }}
             animate={{ opacity: 1, y: 0 }}
             transition={{ duration: 0.6 }}
          >
            <h1 className="text-4xl md:text-5xl font-display font-bold leading-[1.1] mb-6 tracking-tight text-ink max-w-4xl">
              Blog: licencias paso a paso
            </h1>
            <p className="text-base md:text-lg text-gray-500 max-w-2xl leading-relaxed font-light mx-0">
              Guías técnicas, normativa urbanística actualizada y consejos profesionales para licencias, viviendas de uso turístico, cambios de uso y trámites administrativos.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Category Filter */}
      <div className="bg-white border-b border-gray-100 overflow-x-auto blog-mobile-scroll">
        <div className="max-w-7xl mx-auto px-6 md:px-12 py-6 flex gap-4 whitespace-nowrap md:scrollbar-hide">
          {ALL_CATEGORIES.map(cat => (
            <button
              key={cat}
              onClick={() => handleCategoryChange(cat)}
              className={`text-[10px] uppercase tracking-widest font-bold px-6 py-2 transition-all rounded-sm border ${
                activeCategory === cat 
                  ? 'bg-brand text-white border-brand shadow-lg shadow-brand/20' 
                  : 'bg-white text-gray-400 border-gray-100 hover:border-brand hover:text-brand'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <Section className="bg-[#F9FAFB] py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence mode="popLayout">
            {filteredPosts.map((post) => (
              <motion.article
                layout
                key={post.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                className="group flex flex-col bg-white border border-gray-100 overflow-hidden hover:shadow-xl transition-all h-full"
              >
                <Link to={`/blog/${post.slug}`} className="block aspect-[16/10] overflow-hidden">
                  <img 
                    src={post.image} 
                    alt={post.title} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    referrerPolicy="no-referrer"
                  />
                </Link>
                <div className="p-8 flex flex-col flex-grow">
                  <div className="flex flex-wrap gap-2 mb-4">
                    {post.categories.map(cat => (
                      <button 
                        key={cat} 
                        onClick={() => handleCategoryChange(cat)}
                        className="text-[9px] font-bold uppercase tracking-widest text-brand bg-brand/5 px-2 py-1 rounded-sm hover:bg-brand/10 transition-colors cursor-pointer"
                      >
                        {cat}
                      </button>
                    ))}
                  </div>
                  
                  <div className="flex items-center gap-1.5 text-[10px] uppercase tracking-widest text-gray-300 mb-4">
                    <Calendar size={12} /> {formatDate(post.date)}
                  </div>

                  <h2 className="text-xl font-bold mb-4 group-hover:text-brand transition-colors leading-tight uppercase tracking-tight">
                    <Link to={`/blog/${post.slug}`}>
                      {post.title}
                    </Link>
                  </h2>
                  <p className="text-gray-500 text-sm mb-8 flex-grow leading-relaxed font-light">
                    {post.excerpt}
                  </p>
                  <Link to={`/blog/${post.slug}`} className="inline-flex items-center gap-2 text-[11px] font-bold text-brand uppercase tracking-widest group/link">
                    Leer artículo <ArrowRight size={14} className="text-brand group-hover/link:translate-x-1 transition-transform" />
                  </Link>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </div>
      </Section>

      {/* Contact Section - Same as Home */}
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

      {/* Subtle Disclaimer Styling */}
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
