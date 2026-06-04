import { useParams, Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { Check, ArrowRight, MessageCircle } from 'lucide-react';
import { Section, Button } from '../components/ui/Base';
import { services } from '../data/services';
import { blogPosts } from '../data/blog';
import { useState } from 'react';
import { pushToDataLayer, trackFormSubmit } from '../lib/gtm';

export function ServiceDetails() {
  const { slug } = useParams();
  const service = services.find(s => s.slug === slug);
  const [formData, setFormData] = useState({
    nombre: '',
    telefono: '',
    email: '',
    mensaje: ''
  });

  if (!service) {
    return (
      <Section className="pt-32 text-center h-[60vh] flex flex-col items-center justify-center">
        <h1 className="text-4xl font-display mb-4">Servicio no encontrado</h1>
        <Link to="/">
          <Button variant="outline">Volver al inicio</Button>
        </Link>
      </Section>
    );
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    pushToDataLayer('form_submit', { form: `service_detail_${slug}` });
    trackFormSubmit();
    alert('Mensaje recibido. Nos pondremos en contacto con usted en breve.');
    setFormData({ nombre: '', telefono: '', email: '', mensaje: '' });
  };

  const phone = '34638521546';
  const waUrl = `https://wa.me/${phone}?text=Hola ArquiLicencia, necesito información sobre ${service.title}.`;

  const relatedPosts = blogPosts.filter(post => post.relatedService === service.id);

  return (
    <div className="pt-0">
      {/* Hero Section - Matched to Home */}
      <section className="relative pt-24 pb-16 md:pt-36 md:pb-20 bg-white overflow-hidden border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10 text-left">
          <motion.div 
             initial={{ opacity: 0, y: 10 }}
             animate={{ opacity: 1, y: 0 }}
             transition={{ duration: 0.6 }}
          >
            <div className="text-[11px] md:text-sm font-bold uppercase tracking-[0.2em] text-brand mb-4">
              Documentación Técnica Profesional
            </div>
            <h1 className="text-4xl md:text-6xl font-display font-bold leading-[1.1] mb-6 tracking-tight text-ink max-w-4xl">
              {service.title}
            </h1>
            <p className="text-base md:text-lg text-gray-500 max-w-2xl leading-relaxed font-light mb-10 mx-0">
              {service.longDescription}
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

      {/* Second Section: Documentation - Simplified */}
      <Section className="bg-[#F2F2F2] py-20">
        <div className="max-w-4xl mx-auto text-left">
          <h2 className="text-2xl md:text-3xl font-display font-bold uppercase tracking-widest mb-12">
            ¿Qué documentación preparamos?
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {service.whatWeDo.map((item, i) => (
              <div key={i} className="flex gap-3 p-4 bg-white border border-gray-100 rounded-sm shadow-sm">
                <Check className="text-brand shrink-0" size={20} />
                <span className="text-sm font-medium">{item}</span>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* Pricing Section - Grid like Home Service Cards */}
      <Section className="bg-white py-20">
        <div className="max-w-4xl mx-auto text-left md:text-center mb-16">
          <h2 className="text-2xl md:text-3xl font-display font-bold uppercase tracking-widest mb-6">Tarifas Orientativas</h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
          {service.prices.map((price, index) => (
            <div key={index} className={`p-5 md:p-8 bg-white border ${index === 3 ? 'border-brand/50 bg-brand/5' : 'border-gray-200'} rounded-sm flex flex-col justify-between shadow-sm hover:shadow-xl transition-all min-h-[180px] sm:min-h-[280px]`}>
              <div>
                <h3 className="text-lg font-bold mb-2 md:mb-4 uppercase tracking-tight">{price.label}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{price.description}</p>
              </div>
              <span className="text-2xl font-bold text-brand mt-4 sm:mt-auto">{price.value}</span>
            </div>
          ))}
        </div>

        <div className="mt-16 text-left md:text-center">
          <Link to="/contacto">
            <Button size="lg" className="h-16 px-16 text-sm uppercase tracking-[0.2em] font-bold shadow-lg shadow-brand/20">
              Consulta tu caso
            </Button>
          </Link>
          <p className="mt-6 text-[10px] text-gray-400 uppercase tracking-widest max-w-2xl mx-auto text-center">
            {service.pricingSmallPrint}
          </p>
        </div>
      </Section>

      {/* New Section: More Info & Blog Links */}
      <Section className="bg-[#F2F2F2] py-20">
        <div className="max-w-4xl mx-auto">
          <div className="bg-white p-12 border border-gray-100 rounded-sm shadow-sm mb-12">
            <h2 className="text-xl font-bold mb-6 uppercase tracking-widest">Información detallada sobre el servicio</h2>
            <p className="text-gray-600 text-sm leading-relaxed mb-8 whitespace-pre-line">
              {service.detailedDescription}
            </p>
            
            {relatedPosts.length > 0 && (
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
            )}
          </div>
        </div>
      </Section>

      {/* FAQ Section */}
      <Section className="bg-white py-20">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-2xl font-display font-bold uppercase tracking-widest mb-12 text-left md:text-center">Preguntas frecuentes</h2>
          <div className="space-y-4">
            {service.faqs.map((faq, i) => (
              <details key={i} className="group bg-white border border-gray-100 rounded-sm shadow-sm">
                <summary className="p-6 cursor-pointer font-bold uppercase tracking-widest text-xs flex justify-between items-center list-none text-ink/70">
                  {faq.question}
                  <span className="text-brand transition-transform group-open:rotate-180">+</span>
                </summary>
                <div className="px-6 pb-6 text-gray-500 text-sm leading-relaxed border-t border-gray-50 pt-4 font-light">
                  {faq.answer}
                </div>
              </details>
            ))}
          </div>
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
