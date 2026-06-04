import { Link } from 'react-router-dom';
import { services } from '../../data/services';

export function Footer() {
  return (
    <footer className="bg-brand text-white pt-24 pb-12 px-6 md:px-12">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12 mb-16 font-medium">
        <div className="col-span-1 md:col-span-1">
          <Link to="/" className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 bg-white flex items-center justify-center rounded-sm shrink-0">
              <span className="text-brand font-display font-bold text-lg tracking-tighter">AL</span>
            </div>
            <span className="text-2xl font-display font-bold tracking-normal text-white">
              ArquiLicencia
            </span>
          </Link>
          <p className="text-white/80 text-sm leading-relaxed mb-6 italic">
            Documentación técnica profesional para tus proyectos técnicos.
          </p>
        </div>

        <div>
          <h4 className="font-display font-semibold mb-6 uppercase text-xs tracking-[0.2em] text-white/90 no-underline">Servicios</h4>
          <ul className="space-y-4">
            {services.map(s => (
              <li key={s.id}>
                <Link to={`/servicios/${s.slug}`} className="text-white/80 hover:text-white transition-colors text-sm">{s.title}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="font-display font-semibold mb-6 uppercase text-xs tracking-[0.2em] text-white/90">ArquiLicencia</h4>
          <ul className="space-y-4">
            <li><Link to="/blog" className="text-white/80 hover:text-white transition-colors text-sm">Blog & Actualidad</Link></li>
            <li><Link to="/contacto" className="text-white/80 hover:text-white transition-colors text-sm">Contacto</Link></li>
            <li><Link to="/aviso-legal" className="text-white/80 hover:text-white transition-colors text-sm">Aviso Legal</Link></li>
            <li><Link to="/privacidad" className="text-white/80 hover:text-white transition-colors text-sm">Privacidad</Link></li>
            <li><Link to="/cookies" className="text-white/80 hover:text-white transition-colors text-sm">Cookies</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="font-display font-semibold mb-6 uppercase text-xs tracking-[0.2em] text-white/90">Contacto</h4>
          <ul className="space-y-4 text-sm text-white/80">
            <li>info@arquilicencia.com</li>
            <li>+34 638 521 546</li>
            <li>Madrid | Castilla y León | Castilla La Mancha | Cantabria</li>
          </ul>
        </div>
      </div>

      <div className="max-w-7xl mx-auto pt-8 border-t border-white/20 flex flex-col md:flex-row justify-between items-center gap-4">
        <p className="text-[10px] text-white/60 uppercase tracking-[0.3em]">
          © {new Date().getFullYear()} ARQUILICENCIA. TODOS LOS DERECHOS RESERVADOS.
        </p>
      </div>
    </footer>
  );
}
