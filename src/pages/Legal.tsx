import { Section } from '../components/ui/Base';

export function Legal({ type }: { type: 'aviso-legal' | 'privacidad' | 'cookies' }) {
  const content = {
    'aviso-legal': {
      title: 'Aviso Legal',
      body: `
        <h3>1. DATOS IDENTIFICATIVOS</h3>
        <p>En cumplimiento con el deber de información establecido en la Ley 34/2002 de Servicios de la Sociedad de la Información y del Comercio Electrónico, se informa que:</p>
        <p>Titular del sitio web: ArquiLicencia<br/>
        Correo electrónico de contacto: info@arquilicencia.com</p>

        <h3>2. OBJETO</h3>
        <p>El presente sitio web tiene por objeto ofrecer información sobre servicios profesionales de elaboración de documentación técnica relacionada con licencias, cambios de uso y actuaciones urbanísticas.</p>
        <p>El acceso y uso de la web atribuye la condición de usuario, implicando la aceptación de las condiciones aquí recogidas.</p>

        <h3>3. CONDICIONES DE USO</h3>
        <p>El usuario se compromete a:</p>
        <ul>
          <li>Utilizar el sitio web de forma lícita</li>
          <li>No realizar actividades que puedan dañar, sobrecargar o inutilizar la web</li>
          <li>No introducir virus o sistemas dañinos</li>
        </ul>
        <p>ArquiLicencia se reserva el derecho de denegar el acceso en caso de incumplimiento.</p>

        <h3>4. RESPONSABILIDAD</h3>
        <p>ArquiLicencia no se responsabiliza de:</p>
        <ul>
          <li>Errores u omisiones en los contenidos</li>
          <li>Daños derivados del uso de la web</li>
          <li>Fallos técnicos o interrupciones del servicio</li>
        </ul>
        <p>La información proporcionada tiene carácter informativo y no constituye asesoramiento técnico personalizado.</p>

        <h3>5. PROPIEDAD INTELECTUAL</h3>
        <p>Todos los contenidos del sitio web (textos, imágenes, diseño, logotipos, etc.) son propiedad de ArquiLicencia o cuentan con licencia de uso.</p>
        <p>Queda prohibida su reproducción o uso sin autorización expresa.</p>

        <h3>6. ENLACES</h3>
        <p>Este sitio web puede contener enlaces a páginas externas.</p>
        <p>ArquiLicencia no se responsabiliza de los contenidos ni de las políticas de dichos sitios.</p>

        <h3>7. PROTECCIÓN DE DATOS</h3>
        <p>Los datos personales que se recaben serán tratados conforme al Reglamento General de Protección de Datos y la Ley Orgánica 3/2018.</p>
        <p>Para más información, consulte la Política de Privacidad.</p>

        <h3>8. COOKIES</h3>
        <p>Este sitio web utiliza cookies para mejorar la experiencia del usuario.</p>
        <p>Puede consultar más información en la Política de Cookies.</p>

        <h3>9. LEGISLACIÓN APLICABLE</h3>
        <p>La relación entre el usuario y ArquiLicencia se regirá por la normativa española vigente.</p>
      `
    },
    'privacidad': {
      title: 'Política de Privacidad',
      body: `
        <h3>1. RESPONSABLE DEL TRATAMIENTO</h3>
        <p>Titular: ArquiLicencia<br/>
        Correo electrónico: info@arquilicencia.com</p>

        <h3>2. FINALIDAD DEL TRATAMIENTO DE LOS DATOS</h3>
        <p>Los datos personales recabados a través de este sitio web serán utilizados para:</p>
        <ul>
          <li>Atender solicitudes de información o contacto</li>
          <li>Gestionar consultas relacionadas con los servicios ofrecidos</li>
          <li>Prestar servicios profesionales solicitados</li>
          <li>Mejorar la experiencia del usuario en la web</li>
          <li>Enviar comunicaciones informativas, en caso de consentimiento previo</li>
        </ul>
        <p>Los datos recogidos serán adecuados, pertinentes y limitados a lo necesario, conforme al principio de minimización</p>

        <h3>3. LEGITIMACIÓN</h3>
        <p>La base legal para el tratamiento de los datos es:</p>
        <ul>
          <li>El consentimiento del usuario al rellenar formularios o contactar</li>
          <li>La ejecución de una relación precontractual o contractual</li>
          <li>El interés legítimo para mejorar los servicios</li>
        </ul>
        <p>El consentimiento será siempre libre, específico, informado e inequívoco</p>

        <h3>4. CONSERVACIÓN DE LOS DATOS</h3>
        <p>Los datos se conservarán:</p>
        <ul>
          <li>Mientras sean necesarios para la finalidad para la que fueron recabados</li>
          <li>O hasta que el usuario solicite su supresión</li>
          <li>Durante los plazos legales exigibles</li>
        </ul>
        <p>Tras ello, serán eliminados de forma segura</p>

        <h3>5. DESTINATARIOS DE LOS DATOS</h3>
        <p>Los datos no se cederán a terceros salvo:</p>
        <ul>
          <li>Obligación legal</li>
          <li>Proveedores de servicios necesarios para el funcionamiento de la web (hosting, herramientas tecnológicas, etc.), bajo contrato de confidencialidad</li>
        </ul>
        <p>No se realizarán transferencias internacionales de datos, salvo obligación técnica debidamente garantizada.</p>

        <h3>6. DERECHOS DEL USUARIO</h3>
        <p>El usuario puede ejercer en cualquier momento sus derechos:</p>
        <ul>
          <li>Acceso</li>
          <li>Rectificación</li>
          <li>Supresión</li>
          <li>Limitación del tratamiento</li>
          <li>Portabilidad</li>
          <li>Oposición</li>
        </ul>
        <p>Para ejercerlos, puede enviar una solicitud a:<br/>
        info@arquilicencia.com</p>
        <p>Asimismo, tiene derecho a presentar reclamación ante la Agencia Española de Protección de Datos.</p>

        <h3>7. MEDIDAS DE SEGURIDAD</h3>
        <p>ArquiLicencia aplica medidas técnicas y organizativas adecuadas para garantizar:</p>
        <ul>
          <li>La confidencialidad</li>
          <li>La integridad</li>
          <li>La disponibilidad de los datos</li>
        </ul>
        <p>Estas medidas evitan accesos no autorizados, pérdida o alteración de la información</p>

        <h3>8. DATOS RECABADOS</h3>
        <p>A través de este sitio web se pueden recoger los siguientes datos:</p>
        <ul>
          <li>Nombre</li>
          <li>Correo electrónico</li>
          <li>Teléfono</li>
          <li>Información facilitada en formularios</li>
        </ul>
        <p>También se pueden recoger datos de navegación mediante cookies.</p>

        <h3>9. USO DE COOKIES</h3>
        <p>Este sitio web utiliza cookies propias y de terceros para mejorar la navegación.</p>
        <p>Para más información, consulte la Política de Cookies.</p>

        <h3>10. CAMBIOS EN LA POLÍTICA DE PRIVACIDAD</h3>
        <p>ArquiLicencia se reserva el derecho de modificar la presente política para adaptarla a novedades legislativas o cambios en el sitio web.</p>
      `
    },
    'cookies': {
      title: 'Política de Cookies',
      body: `
        <h3>1. ¿QUÉ SON LAS COOKIES?</h3>
        <p>Las cookies son pequeños archivos de texto que se almacenan en el navegador del usuario al visitar una página web. Su finalidad es facilitar el uso y navegación, así como mejorar la experiencia del usuario.</p>

        <h3>2. TIPOS DE COOKIES UTILIZADAS</h3>
        <p>Este sitio web utiliza cookies propias y de terceros, que se clasifican de la siguiente forma:</p>
        
        <p><strong>a) Según la entidad que las gestiona</strong></p>
        <ul>
          <li>Cookies propias: enviadas desde el propio dominio del sitio web.</li>
          <li>Cookies de terceros: enviadas desde dominios externos (por ejemplo, herramientas de análisis o servicios integrados).</li>
        </ul>
        <br />
        <p><strong>b) Según su finalidad</strong></p>
        <ul>
          <li>Cookies técnicas (necesarias): permiten la navegación y el funcionamiento básico de la web.</li>
          <li>Cookies de personalización: permiten recordar preferencias del usuario.</li>
          <li>Cookies de análisis: permiten analizar el comportamiento de los usuarios para mejorar la web.</li>
          <li>Cookies de terceros: como servicios de mensajería o herramientas externas (por ejemplo, WhatsApp).</li>
        </ul>
        <br />
        <p><strong>c) Según el tiempo de permanencia</strong></p>
        <ul>
          <li>Cookies de sesión: se eliminan al cerrar el navegador.</li>
          <li>Cookies persistentes: permanecen almacenadas durante un periodo determinado.</li>
        </ul>
        <br />
        <h3>3. COOKIES UTILIZADAS EN ESTA WEB</h3>
        <p>Este sitio web puede utilizar las siguientes cookies:</p>
        <ul>
          <li>Cookies técnicas necesarias para el funcionamiento del sitio web</li>
          <li>Cookies de análisis (si se utilizan herramientas como Google Analytics)</li>
          <li>Cookies de terceros derivadas del uso del botón de WhatsApp</li>
        </ul>
        <p>El uso de cookies de análisis y de terceros está sujeto al consentimiento del usuario.</p>

        <h3>4. CONSENTIMIENTO</h3>
        <p>Al acceder a este sitio web, el usuario verá un aviso de cookies que le permite:</p>
        <ul>
          <li>Aceptar todas las cookies</li>
          <li>Rechazar las cookies no necesarias</li>
          <li>Configurar sus preferencias</li>
        </ul>
        <p>El consentimiento se podrá modificar en cualquier momento.</p>

        <h3>5. CONFIGURACIÓN Y DESACTIVACIÓN DE COOKIES</h3>
        <p>El usuario puede permitir, bloquear o eliminar las cookies mediante la configuración de su navegador.</p>
        <p>A continuación se indican enlaces a la configuración de los navegadores más habituales:</p>
        <ul>
          <li>Google Chrome</li>
          <li>Mozilla Firefox</li>
          <li>Safari</li>
          <li>Microsoft Edge</li>
        </ul>
        <p>La desactivación de cookies puede afectar al correcto funcionamiento del sitio web.</p>

        <h3>6. COOKIES DE TERCEROS</h3>
        <p>Este sitio web puede incluir servicios de terceros que instalen cookies, como:</p>
        <ul>
          <li>WhatsApp (para facilitar el contacto directo)</li>
          <li>Herramientas de análisis web</li>
        </ul>
        <p>Estas cookies están sujetas a las políticas de privacidad de dichos terceros.</p>

        <h3>7. ACTUALIZACIONES DE LA POLÍTICA DE COOKIES</h3>
        <p>ArquiLicencia se reserva el derecho a modificar la presente Política de Cookies para adaptarla a cambios legislativos o técnicos.</p>
        <p>Se recomienda revisar esta política periódicamente.</p>
      `
    }
  };

  return (
    <div className="pt-24 min-h-screen bg-white">
      <Section className="max-w-4xl">
        <h1 className="text-4xl font-display font-bold mb-12 border-b-4 border-brand inline-block">{content[type].title}</h1>
        <div 
          className="prose prose-brand max-w-none prose-p:text-gray-600 prose-headings:mb-6 prose-headings:mt-12"
          dangerouslySetInnerHTML={{ __html: content[type].body }}
        />
      </Section>
      <style>{`
        .prose h3 { font-size: 1.25rem; font-weight: bold; margin-bottom: 1rem; color: #121212; }
        .prose p { margin-bottom: 1.5rem; line-height: 1.8; }
      `}</style>
    </div>
  );
}
