import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, MessageCircle } from 'lucide-react';
import { Section, Button } from '../components/ui/Base';
import { pushToDataLayer, trackFormSubmit } from '../lib/gtm';

export function Contact() {
  const [formData, setFormData] = useState({
    nombre: '',
    telefono: '',
    email: '',
    servicio: '',
    mensaje: ''
  });
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success'>('idle');

  const waUrl = `https://wa.me/34638521546?text=${encodeURIComponent('Hola ArquiLicencia, me gustaría solicitar información.')}`;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('submitting');
    // Simulated submission
    setTimeout(() => {
      setStatus('success');
      pushToDataLayer('form_submit', { form: 'main_contact' });
      trackFormSubmit();
      setFormData({ nombre: '', telefono: '', email: '', servicio: '', mensaje: '' });
    }, 1500);
  };

  return (
    <div className="pt-24 bg-[#F9FAFB] min-h-screen">
      <Section className="pb-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-start">
          <div>
            <h1 className="text-4xl md:text-6xl font-display font-bold mb-8">Hablemos de <span className="text-brand">tu proyecto.</span></h1>
            <p className="text-lg md:text-xl text-gray-500 mb-12 leading-relaxed max-w-lg">
              Solicita presupuesto sin compromiso para la redacción de tu documentación técnica. Atendemos consultas en menos de 24h.
            </p>

            <div className="space-y-8 mb-12">
              <div className="flex gap-6">
                <div className="w-12 h-12 bg-white border border-gray-100 flex items-center justify-center shrink-0">
                  <Mail className="text-brand" size={20} />
                </div>
                <div>
                  <h4 className="font-bold text-sm uppercase tracking-widest mb-1">Email</h4>
                  <p className="text-gray-500">info@arquilicencia.com</p>
                </div>
              </div>

              <div className="flex gap-6">
                <div className="w-12 h-12 bg-white border border-gray-100 flex items-center justify-center shrink-0">
                  <Phone className="text-brand" size={20} />
                </div>
                <div>
                  <h4 className="font-bold text-sm uppercase tracking-widest mb-1">WHATSAPP</h4>
                  <p className="text-gray-500">+34 638 521 546</p>
                </div>
              </div>

              <div className="flex gap-6">
                <div className="w-12 h-12 bg-white border border-gray-100 flex items-center justify-center shrink-0">
                  <MapPin className="text-brand" size={20} />
                </div>
                <div>
                  <h4 className="font-bold text-sm uppercase tracking-widest mb-1">Ámbito de Trabajo</h4>
                  <p className="text-gray-500">Madrid, Cantabria, Segovia, Castilla y León y Castilla-La Mancha</p>
                </div>
              </div>
            </div>

            <div className="p-8 bg-brand/5 border border-brand/10 inline-block">
               <h5 className="font-bold mb-2 flex items-center gap-2 italic text-brand">
                 <MessageCircle className="text-brand" size={18} /> ¿Prefieres vía rápida?
               </h5>
               <p className="text-sm text-brand-dark/70 mb-4">Escríbenos por WhatsApp y te responderemos al instante.</p>
               <a href={waUrl} target="_blank" rel="noopener noreferrer">
                 <Button variant="primary" size="sm" className="bg-brand hover:bg-brand-dark border-none">Abrir Chat de WhatsApp</Button>
               </a>
            </div>
          </div>

          <div className="bg-white p-8 md:p-12 border border-gray-100 shadow-2xl relative">
            {status === 'success' ? (
              <div className="text-center py-20">
                <div className="w-20 h-20 bg-brand/10 text-brand rounded-full flex items-center justify-center mx-auto mb-6">
                  <Send size={32} />
                </div>
                <h3 className="text-2xl font-bold mb-4">Mensaje enviado</h3>
                <p className="text-gray-500 mb-8">Gracias por contactar con ArquiLicencia. Un técnico revisará tu solicitud y te contactará en breve.</p>
                <Button onClick={() => setStatus('idle')} variant="outline">Enviar otro mensaje</Button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-xs uppercase tracking-widest font-bold text-gray-400">Nombre Completo</label>
                    <input 
                      required
                      type="text" 
                      className="w-full bg-gray-50 border-none px-4 py-3 text-sm focus:ring-2 focus:ring-brand outline-none transition-all"
                      value={formData.nombre}
                      onChange={e => setFormData({...formData, nombre: e.target.value})}
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs uppercase tracking-widest font-bold text-gray-400">Teléfono</label>
                    <input 
                      required
                      type="tel" 
                      className="w-full bg-gray-50 border-none px-4 py-3 text-sm focus:ring-2 focus:ring-brand outline-none transition-all"
                      value={formData.telefono}
                      onChange={e => setFormData({...formData, telefono: e.target.value})}
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-xs uppercase tracking-widest font-bold text-gray-400">Email de contacto</label>
                  <input 
                    required
                    type="email" 
                    className="w-full bg-gray-50 border-none px-4 py-3 text-sm focus:ring-2 focus:ring-brand outline-none transition-all"
                    value={formData.email}
                    onChange={e => setFormData({...formData, email: e.target.value})}
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-xs uppercase tracking-widest font-bold text-gray-400">Tipo de servicio</label>
                  <select 
                    required
                    className="w-full bg-gray-50 border-none px-4 py-3 text-sm focus:ring-2 focus:ring-brand outline-none transition-all"
                    value={formData.servicio}
                    onChange={e => setFormData({...formData, servicio: e.target.value})}
                  >
                    <option value="">Selecciona una opción</option>
                    <option value="vut">Vivienda de Uso Turístico</option>
                    <option value="actividad">Licencia de Actividad</option>
                    <option value="cambio-uso">Cambio de Uso</option>
                    <option value="segregacion">Segregación o Agrupación</option>
                    <option value="otros">Otros</option>
                  </select>
                </div>

                <div className="space-y-2">
                  <label className="text-xs uppercase tracking-widest font-bold text-gray-400">Mensaje / Detalles del proyecto</label>
                  <textarea 
                    rows={4}
                    className="w-full bg-gray-50 border-none px-4 py-3 text-sm focus:ring-2 focus:ring-brand outline-none transition-all resize-none"
                    value={formData.mensaje}
                    onChange={e => setFormData({...formData, mensaje: e.target.value})}
                  ></textarea>
                </div>

                <Button 
                  type="submit" 
                  size="lg" 
                  className="w-full h-16 shadow-lg shadow-brand/10"
                  disabled={status === 'submitting'}
                >
                  {status === 'submitting' ? 'Enviando...' : 'Solicitar Presupuesto'}
                </Button>
                
                <p className="text-[10px] text-gray-400 text-center uppercase tracking-tighter leading-tight mt-6">
                  Al enviar este formulario aceptas nuestra política de privacidad. Trataremos tus datos únicamente para dar respuesta a tu solicitud.
                </p>
              </form>
            )}
          </div>
        </div>
      </Section>
    </div>
  );
}
