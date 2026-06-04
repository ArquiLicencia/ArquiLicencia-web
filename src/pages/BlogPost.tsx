import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Calendar, Tag, Share2, Facebook, Twitter, Linkedin, MessageCircle } from 'lucide-react';
import { Section, Button } from '../components/ui/Base';
import { blogPosts } from '../data/blog';
import { services } from '../data/services';

export function BlogPostPage() {
  const { slug } = useParams();
  const post = blogPosts.find(p => p.slug === slug);

  if (!post) {
    return (
      <Section className="pt-32 text-center h-[60vh] flex flex-col items-center justify-center">
        <h1 className="text-4xl font-display mb-4">Artículo no encontrado</h1>
        <Link to="/blog">
          <Button variant="outline">Volver al blog</Button>
        </Link>
      </Section>
    );
  }

  const associatedService = services.find(s => s.id === post.relatedService);
  const serviceName = associatedService ? associatedService.title : '';
  const phone = '34638521546';
  const waText = serviceName 
    ? `Hola ArquiLicencia, necesito información sobre ${serviceName}`
    : `Hola ArquiLicencia, necesito información sobre ${post.title}`;
  const waUrl = `https://wa.me/${phone}?text=${encodeURIComponent(waText)}`;

  const budgetWaText = serviceName 
    ? `Hola ArquiLicencia, quiero solicitar un presupuesto sobre ${serviceName}`
    : `Hola ArquiLicencia, quiero solicitar un presupuesto sobre ${post.title}`;
  const budgetWaUrl = `https://wa.me/${phone}?text=${encodeURIComponent(budgetWaText)}`;

  const serviceSlugMap: Record<string, string> = {
    'vut': 'licencia-vut',
    'actividad': 'licencia-actividad',
    'cambio-uso': 'cambio-de-uso',
    'segregacion': 'segregacion-agrupacion'
  };

  const serviceSlug = post.relatedService ? serviceSlugMap[post.relatedService] || post.relatedService : '';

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
    <article className="pt-0 bg-[#F9FAFB]">
      {/* Post Header */}
      <div className="bg-white border-b border-gray-100">
        <div className="max-w-4xl mx-auto px-6 md:px-12 pt-32 pb-12">
          <Link to="/blog" className="inline-flex items-center gap-2 text-sm text-gray-500 hover:text-brand transition-colors mb-12">
            <ArrowLeft size={16} /> Volver al blog
          </Link>
          <div className="flex flex-wrap items-center gap-4 text-[10px] uppercase tracking-[0.2em] text-gray-400 mb-6">
            <div className="flex flex-wrap gap-2">
              {post.categories.map(cat => (
                <Link 
                  key={cat} 
                  to={`/blog?filter=${cat}`}
                  className="text-[9px] font-bold uppercase tracking-widest text-brand bg-brand/5 px-2 py-1 rounded-sm hover:bg-brand hover:text-white transition-colors"
                >
                  {cat}
                </Link>
              ))}
            </div>
            <span className="hidden sm:inline">•</span>
            <span>{formatDate(post.date)}</span>
          </div>
          <h1 className="text-4xl md:text-6xl font-display font-bold mb-8 leading-[1.1]">{post.title}</h1>
        </div>
      </div>

      {/* Featured Image */}
      <div className="max-w-6xl mx-auto px-6 md:px-12 mt-16 mb-16">
        <div className="aspect-[21/9] overflow-hidden rounded-sm">
          <img 
            src={post.image} 
            alt={post.title} 
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
        </div>
      </div>

      {/* Content Area */}
      <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-12 gap-16 pb-24">
        {/* Left Sidebar: Social Share */}
        <div className="lg:col-span-1 hidden lg:block">
          <div className="sticky top-32 flex flex-col gap-4">
            <span className="text-[10px] uppercase tracking-widest text-gray-400 font-bold mb-2">Compartir</span>
            <button className="w-10 h-10 border border-gray-100 rounded-full flex items-center justify-center hover:bg-brand hover:text-white hover:border-brand transition-all bg-white"><Facebook size={18} /></button>
            <button className="w-10 h-10 border border-gray-100 rounded-full flex items-center justify-center hover:bg-brand hover:text-white hover:border-brand transition-all bg-white"><Twitter size={18} /></button>
            <button className="w-10 h-10 border border-gray-100 rounded-full flex items-center justify-center hover:bg-brand hover:text-white hover:border-brand transition-all bg-white"><Linkedin size={18} /></button>
          </div>
        </div>

        {/* Main Content */}
        <div className="lg:col-span-8 bg-white p-8 md:p-12 border border-gray-100 rounded-sm">
          <div 
            className="prose md:prose-lg blog-post-content max-w-none prose-headings:font-display prose-headings:font-bold prose-brand prose-img:rounded-sm italic-first-p"
            dangerouslySetInnerHTML={{ __html: post.content }}
          />
          
          <div className="mt-20 pt-12 border-t border-gray-100">
            <h3 className="text-xl font-bold mb-6">¿Necesitas ayuda técnica con tu proyecto?</h3>
            <p className="text-gray-600 mb-8">Nuestros expertos revisaran tu caso y prepararan toda la documentación necesaria con rigor y rapidez.</p>
            <a href={budgetWaUrl} target="_blank" rel="noopener noreferrer">
              <Button size="lg" className="uppercase tracking-widest text-xs font-bold">Solicitar Presupuesto Ahora</Button>
            </a>
          </div>
        </div>

        {/* Right Sidebar: Related Items */}
        <div className="lg:col-span-3">
          <div className="sticky top-32 space-y-12">
            {post.relatedService && (
              <div className="bg-white p-8 border border-gray-100 rounded-sm">
                <h4 className="text-xs uppercase tracking-widest font-bold mb-6 border-b border-brand pb-2 text-brand">Sobre este servicio</h4>
                <p className="text-sm text-gray-500 leading-relaxed mb-6">
                  Este artículo forma parte de nuestra guía técnica para la gestión de licencias urbanísticas.
                </p>
                <Link to={`/servicios/${serviceSlug}`} className="text-[11px] font-bold text-brand hover:text-brand transition-colors uppercase tracking-widest flex items-center gap-2 group">
                  SABER MÁS SOBRE ESTE SERVICIO <span className="group-hover:translate-x-1 transition-transform">→</span>
                </Link>
              </div>
            )}
            
            <div className="bg-[#dae7e7] p-8 text-ink rounded-sm border border-brand/10">
              <div className="flex items-center gap-3 mb-4">
                <MessageCircle className="text-brand" size={24} />
                <h4 className="font-bold uppercase tracking-widest text-sm">¿Hablamos?</h4>
              </div>
              <p className="text-xs text-gray-500 mb-8 leading-relaxed">Resolvemos tus dudas técnicas por WhatsApp de forma instantánea y profesional.</p>
              <a href={waUrl} target="_blank" rel="noopener noreferrer">
                <Button className="w-full text-xs py-4 font-bold uppercase tracking-widest shadow-lg shadow-brand/10 hover:scale-[1.02] transition-transform">
                  Contactar hoy
                </Button>
              </a>
            </div>
          </div>
        </div>
      </div>
      
      <style>{`
        .prose h3 { margin-top: 2em; margin-bottom: 1em; }
        .prose p { margin-bottom: 1.5em; color: #4B5563; line-height: 1.8; }
        .prose ul { margin-bottom: 2em; list-style-type: square; padding-left: 1.5em; }
        .prose li { margin-bottom: 0.5em; color: #4B5563; }
        @media (max-width: 768px) {
          .blog-post-content p, .blog-post-content li {
            font-size: 14px !important;
            line-height: 1.6 !important;
          }
        }
      `}</style>
    </article>
  );
}
