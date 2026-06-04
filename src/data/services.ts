import { Service } from '../types';

export const services: Service[] = [
  {
    id: 'vut',
    slug: 'licencia-vut',
    title: 'Vivienda de Uso Turístico (VUT)',
    shortDescription: 'Documentación técnica necesaria para el registro de tu vivienda turística.',
    longDescription: 'Preparamos toda la documentación técnica requerida por la normativa vigente para que puedas registrar tu vivienda como uso turístico.',
    detailedDescription: 'La implantación de una Vivienda de Uso Turístico (VUT) consiste en adaptar un inmueble residencial para su explotación como alojamiento de corta estancia, cumpliendo con la normativa urbanística, técnica y autonómica aplicable. Este proceso requiere verificar previamente la viabilidad del uso, en función del planeamiento urbanístico, las condiciones del edificio y los requisitos específicos exigidos por cada comunidad autónoma o municipio.\n\nEl servicio incluye la redacción de la documentación técnica necesaria para acreditar que la vivienda cumple con las condiciones de habitabilidad, seguridad y uso exigidas. Esto implica la elaboración de memoria técnica, planos y justificación normativa, fundamentales para iniciar el procedimiento administrativo correspondiente con garantías.',
    whatWeDo: [
      'Estudio de viabilidad técnica según normativa.',
      'Redacción de memoria técnica con planos y fotografías.',
      'Elaboración de planos acotados y a escala, con superficies y alturas.',
      'Justificación del cumplimiento de la normativa municipal y autonómica.'
    ],
    whatWeDontDo: [
      'Tramitación ante el ayuntamiento o comunidad.',
      'Pago de tasas administrativas.',
      'Gestión de comunidades de vecinos.'
    ],
    includes: [
      'Memoria técnica visada (si se requiere).',
      'Planos en formato PDF y CAD.',
      'Asesoramiento técnico inicial.'
    ],
    prices: [
      { label: 'Hasta 60 m²', value: 'desde 550€', description: 'Redacción técnica para espacios pequeños con máxima eficiencia.' },
      { label: 'De 60 a 90 m²', value: 'desde 650€', description: 'El estándar para viviendas y locales comerciales convencionales.' },
      { label: 'De 90 a 120 m²', value: 'desde 750€', description: 'Documentación detallada para proyectos de mayor envergadura.' },
      { label: 'Más de 120 m²', value: 'desde 850€', description: 'Proyectos a medida según las necesidades específicas de tu espacio.' }
    ],
    pricingSmallPrint: 'Precios finales sujetos a revisión técnica de la vivienda. Precios sin impuestos incluidos. Los planos se presupuestan aparte. El estudio de viabilidad está sujeto a la normativa aplicable y su coste corresponde al 50% del precio total, quedando el 50% restante pendiente tras su realización.',
    faqs: [
      { question: '¿Puedo empezar a alquilar antes de tener todo aprobado?', answer: 'No es recomendable. Iniciar la actividad sin cumplir la normativa puede conllevar sanciones o la suspensión del uso por lo que es imprescindible contar previamente con la documentación técnica y asegurarse de que la vivienda cumple todos los requisitos.' },
      { question: '¿Podéis decirme si mi vivienda es viable antes de empezar?', answer: 'Sí. Realizamos un estudio de viabilidad técnica y normativa en el que analizamos si la vivienda cumple las condiciones exigidas según su ubicación, el edificio y la normativa aplicable. Este paso es clave para evitar problemas posteriores. Su coste corresponde al 50% del precio total, quedando el 50% restante pendiente tras su realización, en caso de viabilidad.' },
      { question: '¿Qué documentación necesito exactamente?', answer: 'Necesitarás una memoria técnica redactada por un arquitecto, junto con fotografías y planos actualizados de la vivienda y, en su caso, un plano de evacuación. Además, es necesario justificar el cumplimiento de la normativa urbanística y de los requisitos específicos de vivienda de uso turístico.' },
      { question: '¿Hacéis obras para que la vivienda cumpla?', answer: 'No. Nuestro servicio se centra en el análisis de viabilidad y la redacción de la documentación técnica necesaria. En caso de que el inmueble requiera adaptaciones, te indicaremos qué actuaciones serían necesarias, pero no ejecutamos obras.' }
    ]
  },
  {
    id: 'actividad',
    slug: 'licencia-actividad',
    title: 'Licencia de Actividad / Apertura',
    shortDescription: 'Memoria y planos para locales comerciales y oficinas.',
    longDescription: 'Si vas a abrir un negocio, necesitas un proyecto técnico que garantice que el local cumple con la normativa de seguridad, accesibilidad y protección contra incendios.',
    detailedDescription: 'La licencia de actividad es el procedimiento necesario para legalizar el funcionamiento de un local destinado a una actividad económica, asegurando que cumple con la normativa urbanística, de seguridad, accesibilidad, protección contra incendios y, en su caso, sanitaria o ambiental. Su complejidad varía en función del tipo de negocio, superficie, aforo y características técnicas de la actividad.\n\nEl servicio consiste en la elaboración de la documentación técnica requerida para la apertura o regularización del local, incluyendo memoria, planos y justificación del cumplimiento normativo. Este estudio previo permite detectar condicionantes técnicos o urbanísticos y asegurar que la actividad es viable antes de su implantación.',
    whatWeDo: [
      'Estudio de viabilidad técnica según normativa.',
      'Redacción de memoria técnica con planos y fotografías.',
      'Elaboración de planos acotados y a escala, con superficies y alturas.',
      'Justificación del cumplimiento de la normativa municipal y autonómica.'
    ],
    whatWeDontDo: [
      'Ejecución de obras de adecuación.',
      'Suministro de mobiliario o maquinaria.',
      'Presentación física del expediente.'
    ],
    includes: [
      'Proyecto completo firmado por arquitecto/técnico.',
      'Copias digitales y preparadas para plataforma telemática.'
    ],
    prices: [
      { label: 'Hasta 60 m²', value: 'desde 850€', description: 'Redacción técnica para espacios pequeños con máxima eficiencia.' },
      { label: 'De 60 a 80 m²', value: 'desde 950€', description: 'El estándar para viviendas y locales comerciales convencionales.' },
      { label: 'De 80 a 100 m²', value: 'desde 1050€', description: 'Documentación detallada para proyectos de mayor envergadura.' },
      { label: 'Más de 100 m²', value: 'desde 1150€', description: 'Proyectos a medida según las necesidades específicas de tu espacio.' }
    ],
    pricingSmallPrint: 'Precios finales sujetos a revisión técnica del local. Precios sin impuestos incluidos. Negocios con cocina industrial, aforos superiores a 50 personas, actividades industriales o sanitarias llevarán un suplemento por complejidad técnica que se detallará en un presupuesto anexo. Los planos se presupuestan aparte. El estudio de viabilidad está sujeto a la normativa aplicable y su coste corresponde al 50% del precio total, quedando el 50% restante pendiente tras su realización.',
    faqs: [
      { question: '¿Qué actividades son más complejas de legalizar?', answer: 'Las actividades con mayores exigencias técnicas suelen ser aquellas que implican cocina industrial (como restaurantes), aforos elevados, actividades sanitarias o usos industriales. Estas requieren cumplir normativa más estricta en materia de seguridad, ventilación, accesibilidad o instalaciones.' },
      { question: '¿Podéis decirme si mi local es viable antes de empezar?', answer: 'Sí. Realizamos un estudio de viabilidad técnica y normativa en el que analizamos si el local cumple las condiciones exigidas según su ubicación, el tipo de actividad, el edificio y la normativa aplicable. Este paso es clave para evitar problemas posteriores. Su coste corresponde al 50% del precio total, quedando el 50% restante pendiente tras su realización, en caso de viabilidad.' },
      { question: '¿Hacéis obras para que el local cumpla?', answer: 'No. Nos encargamos exclusivamente de la redacción de la documentación técnica y del estudio de viabilidad. Si el local necesita adaptaciones, te indicaremos qué requisitos debe cumplir, pero no realizamos las obras.' }
    ]
  },
  {
    id: 'cambio-uso',
    slug: 'cambio-de-uso',
    title: 'Cambio de Uso',
    shortDescription: 'Transformamos espacios existentes para nuevos usos habitables con plena garantía técnica.',
    longDescription: 'El cambio de uso requiere el cumplimiento estricto del Código Técnico de la Edificación (CTE) y las ordenanzas municipales de habitabilidad.',
    detailedDescription: 'El cambio de uso es el procedimiento mediante el cual se transforma legalmente el destino de un inmueble, por ejemplo, de local a vivienda o viceversa. Este trámite implica verificar que el nuevo uso cumple con las condiciones urbanísticas, de habitabilidad y técnicas exigidas por la normativa vigente, así como con el planeamiento municipal aplicable.\n\nEl servicio incluye el análisis de viabilidad del cambio y la redacción de la documentación técnica necesaria para justificar el cumplimiento de todos los requisitos. Esto abarca memoria técnica, planos y adaptación a normativa, garantizando que el proceso pueda desarrollarse conforme a la legalidad.',
    whatWeDo: [
      'Estudio de viabilidad técnica según normativa.',
      'Redacción de memoria técnica con planos y fotografías.',
      'Elaboración de planos acotados y a escala, con superficies y alturas.',
      'Justificación del cumplimiento de la normativa municipal y autonómica.'
    ],
    whatWeDontDo: [
      'Gestión de licencias de obra.',
      'Construcción o reformas.',
      'Gestión de cédulas de habitabilidad.'
    ],
    includes: [
      'Proyecto básico y de ejecución.',
      'Estudio de gestión de residuos.'
    ],
    prices: [
      { label: 'Hasta 60 m²', value: 'desde 850€', description: 'Redacción técnica para espacios pequeños con máxima eficiencia.' },
      { label: 'De 60 a 80 m²', value: 'desde 950€', description: 'El estándar para viviendas y locales comerciales convencionales.' },
      { label: 'De 80 a 100 m²', value: 'desde 1050€', description: 'Documentación detallada para proyectos de mayor envergadura.' },
      { label: 'Más de 100 m²', value: 'desde 1150€', description: 'Proyectos a medida según las necesidades específicas de tu espacio.' }
    ],
    pricingSmallPrint: 'Precios finales sujetos a revisión técnica del local o vivienda. Precios sin impuestos incluidos. Los planos se presupuestan aparte. El estudio de viabilidad está sujeto a la normativa aplicable y su coste corresponde al 50% del precio total, quedando el 50% restante pendiente tras su realización.',
    faqs: [
      { question: '¿Puedo convertir un local en vivienda?', answer: 'Depende. No todos los locales pueden transformarse en vivienda, ya que deben cumplir requisitos urbanísticos, de habitabilidad y de normativa municipal. Es necesario analizar cada caso concreto para determinar si el cambio de uso es viable.' },
      { question: '¿Podéis decirme si mi local es viable antes de empezar?', answer: 'Sí. Realizamos un estudio de viabilidad técnica y normativa en el que analizamos si el local cumple las condiciones exigidas para determinar si el cambio de uso es posible antes de iniciar el proceso. Este paso es clave para evitar problemas posteriores. Su coste corresponde al 50% del precio total, quedando el 50% restante pendiente tras su realización, en caso de viabilidad.' },
      { question: '¿Hacéis obras para que el local cumpla?', answer: 'No. Nuestro servicio consiste en el análisis técnico y la redacción de la documentación necesaria. Si el inmueble requiere obras para cumplir la normativa, te indicaremos cuáles serían necesarias, pero no ejecutamos esas intervenciones.' }
    ]
  },
  {
    id: 'agrupacion',
    slug: 'agrupacion',
    title: 'Agrupación',
    shortDescription: 'Unión de fincas registrales, viviendas o locales.',
    longDescription: 'Documentación técnica para agrupar varias fincas en una sola, cumpliendo con la normativa urbanística y de habitabilidad necesaria.',
    detailedDescription: 'La agrupación consiste en la unión de dos o más fincas registrales en una única unidad, generando un solo inmueble desde el punto de vista jurídico y catastral. Este proceso requiere comprobar que la operación es compatible con la normativa urbanística y que no se vulneran condiciones como edificabilidad, uso o configuración del edificio.\n\nEl servicio incluye el estudio de viabilidad y la redacción de la documentación técnica necesaria para formalizar la agrupación, justificando el cumplimiento de la normativa aplicable y definiendo gráficamente la nueva configuración resultante mediante planos.',
    whatWeDo: [
      'Estudio de viabilidad técnica según normativa.',
      'Redacción de memoria técnica con planos y fotografías.',
      'Elaboración de planos acotados y a escala, con superficies y alturas.',
      'Justificación del cumplimiento de la normativa municipal y autonómica.'
    ],
    whatWeDontDo: [
      'Gestión notarial o registros de la propiedad.',
      'Pago de impuestos asociados.',
      'Ejecución de obras de unión.'
    ],
    includes: [
      'Documentación técnica visada.',
      'Planos de agrupación detallados.'
    ],
    prices: [
      { label: 'Hasta 60 m²', value: 'desde 850€', description: 'Redacción técnica para espacios pequeños con máxima eficiencia.' },
      { label: 'De 60 a 80 m²', value: 'desde 950€', description: 'El estándar para viviendas y locales comerciales convencionales.' },
      { label: 'De 80 a 100 m²', value: 'desde 1050€', description: 'Documentación detallada para proyectos de mayor envergadura.' },
      { label: 'Más de 100 m²', value: 'desde 1150€', description: 'Proyectos a medida según las necesidades específicas de tu espacio.' }
    ],
    pricingSmallPrint: 'Precios finales sujetos a revisión técnica del local o vivienda. Precios sin impuestos incluidos. Los planos se presupuestan aparte. El estudio de viabilidad está sujeto a la normativa aplicable y su coste corresponde al 50% del precio total, quedando el 50% restante pendiente tras su realización.',
    faqs: [
      { question: '¿Podéis decirme si mi local es viable antes de empezar?', answer: 'Sí. Realizamos un estudio de viabilidad técnica y normativa en el que analizamos si el local cumple las condiciones exigidas para determinar si la agrupación es viable, teniendo en cuenta aspectos como edificabilidad, uso y configuración del edificio. Este paso es clave para evitar problemas posteriores. Su coste corresponde al 50% del precio total, quedando el 50% restante pendiente tras su realización, en caso de viabilidad.' },
      { question: '¿Hacéis obras para que el local cumpla?', answer: 'No. Nos encargamos del estudio de viabilidad y de la documentación técnica necesaria para la agrupación. Si fueran necesarias modificaciones físicas, te indicaremos los requisitos, pero no realizamos obras.' }
    ]
  },
  {
    id: 'segregacion',
    slug: 'segregacion',
    title: 'Segregación',
    shortDescription: 'División de fincas registrales, viviendas o locales.',
    longDescription: 'Documentación técnica para dividir una finca en varias independientes, cumpliendo estrictamente con la normativa urbanística y superficies mínimas.',
    detailedDescription: 'La segregación es el proceso inverso a la agrupación, mediante el cual una finca se divide en dos o más unidades independientes. Este trámite está sujeto a estrictos condicionantes urbanísticos, como superficies mínimas, acceso independiente, condiciones de habitabilidad y cumplimiento del planeamiento vigente.\n\nEl servicio consiste en analizar la viabilidad de la división y redactar la documentación técnica necesaria para justificar que las nuevas unidades cumplen con todos los requisitos exigidos. Incluye memoria, planos y verificación normativa, asegurando que la actuación pueda llevarse a cabo sin problemas legales o técnicos.',
    whatWeDo: [
      'Estudio de viabilidad técnica según normativa.',
      'Redacción de memoria técnica con planos y fotografías.',
      'Elaboración de planos acotados y a escala, con superficies y alturas.',
      'Justificación del cumplimiento de la normativa municipal y autonómica.'
    ],
    whatWeDontDo: [
      'Gestión notarial o registros de la propiedad.',
      'Pago de impuestos asociados.',
      'Defensa jurídica en conflictos vecinales.'
    ],
    includes: [
      'Documentación para certificado de innecesariedad de licencia o licencia de segregación.',
      'Planos de división independientes.'
    ],
    prices: [
      { label: 'Hasta 70 m²', value: 'desde 850€', description: 'Redacción técnica para espacios pequeños con máxima eficiencia.' },
      { label: 'De 70 a 90 m²', value: 'desde 950€', description: 'El estándar para viviendas y locales comerciales convencionales.' },
      { label: 'De 90 a 110 m²', value: 'desde 1050€', description: 'Documentación detallada para proyectos de mayor envergadura.' },
      { label: 'Más de 110 m²', value: 'desde 1150€', description: 'Proyectos a medida según las necesidades específicas de tu espacio.' }
    ],
    pricingSmallPrint: 'Precios finales sujetos a revisión técnica del local o vivienda. Precios sin impuestos incluidos. Los planos se presupuestan aparte. El estudio de viabilidad está sujeto a la normativa aplicable y su coste corresponde al 50% del precio total, quedando el 50% restante pendiente tras su realización.',
    faqs: [
      { question: '¿Podéis decirme si mi local es viable antes de empezar?', answer: 'Sí. Realizamos un estudio de viabilidad técnica y normativa en el que analizamos si el local cumple las condiciones exigidas para determinar si la segregación cumple con la normativa aplicable, incluyendo superficies mínimas, accesos independientes y condiciones de habitabilidad, antes de iniciar el proceso. Este paso es clave para evitar problemas posteriores. Su coste corresponde al 50% del precio total, quedando el 50% restante pendiente tras su realización, en caso de viabilidad.' },
      { question: '¿Hacéis obras para que el local cumpla?', answer: 'No. Nuestro trabajo se centra en la viabilidad técnica y la redacción de la documentación necesaria. En caso de que se requieran adaptaciones, te indicaremos qué condiciones deben cumplirse, pero no ejecutamos obras.' }
    ]
  },
  {
    id: 'apartamentos-rurales',
    slug: 'apartamentos-rurales',
    title: 'Apartamentos Rurales',
    shortDescription: 'Documentación técnica necesaria para el registro de tus apartamentos rurales.',
    longDescription: 'Preparamos toda la documentación técnica requerida por la normativa vigente para que puedas registrar tus apartamentos rurales.',
    detailedDescription: 'La implantación de Apartamentos Rurales consiste en adaptar un inmueble o complejo residencial en el medio rural para su explotación turística, cumpliendo con los estándares de habitabilidad, seguridad y las Ordenanzas Técnicas y de Turismo aplicables. Este proceso requiere un riguroso análisis de viabilidad técnica y zonificación urbanística regional.\n\nEl servicio incluye la redacción de la memoria técnica y planos requeridos por los organismos competentes autonómicos y locales para acreditar que el establecimiento reúne las condiciones exigidas por la normativa sectorial de turismo rústico.',
    whatWeDo: [
      'Estudio de viabilidad técnica según normativa.',
      'Redacción de memoria técnica con planos y fotografías.',
      'Elaboración de planos acotados y a escala, con superficies y alturas.',
      'Justificación del cumplimiento de la normativa municipal y autonómica.'
    ],
    whatWeDontDo: [
      'Tramitación ante el ayuntamiento o comunidad.',
      'Pago de tasas administrativas.',
      'Gestión de comunidades de vecinos.'
    ],
    includes: [
      'Memoria técnica visada (si se requiere).',
      'Planos en formato PDF y CAD.',
      'Asesoramiento técnico inicial.'
    ],
    prices: [
      { label: 'Hasta 60 m²', value: 'desde 550€', description: 'Redacción técnica para espacios pequeños con máxima eficiencia.' },
      { label: 'De 60 a 90 m²', value: 'desde 650€', description: 'El estándar para viviendas y locales comerciales convencionales.' },
      { label: 'De 90 a 120 m²', value: 'desde 750€', description: 'Documentación detallada para proyectos de mayor envergadura.' },
      { label: 'Más de 120 m²', value: 'desde 850€', description: 'Proyectos a medida según las necesidades específicas de tu espacio.' }
    ],
    pricingSmallPrint: 'Precios finales sujetos a revisión técnica de la vivienda. Precios sin impuestos incluidos. Los planos se presupuestan aparte. El estudio de viabilidad está sujeto a la normativa aplicable y su coste corresponde al 50% del precio total, quedando el 50% restante pendiente tras su realización.',
    faqs: [
      { question: '¿Puedo empezar a alquilar antes de tener todo aprobado?', answer: 'No es recomendable. Iniciar la actividad sin cumplir la normativa puede conllevar sanciones o la suspensión del uso por lo que es imprescindible contar previamente con la documentación técnica y asegurarse de que la vivienda cumple todos los requisitos.' },
      { question: '¿Podéis decirme si mi vivienda es viable antes de empezar?', answer: 'Sí. Realizamos un estudio de viabilidad técnica y normativa en el que analizamos si la vivienda cumple las condiciones exigidas según su ubicación, el edificio y la normativa aplicable. Este paso es clave para evitar problemas posteriores. Su coste corresponde al 50% del precio total, quedando el 50% restante pendiente tras su realización, en caso de viabilidad.' },
      { question: '¿Qué documentación necesito exactamente?', answer: 'Necesitarás una memoria técnica redactada por un arquitecto, junto con fotografías y planos actualizados de la vivienda y, en su caso, un plano de evacuación. Además, es necesario justificar el cumplimiento de la normativa urbanística y de los requisitos específicos de apartamentos de turismo rural.' },
      { question: '¿Hacéis obras para que la vivienda cumpla?', answer: 'No. Nuestro servicio se centra en el análisis de viabilidad y la redacción de la documentación técnica necesaria. En caso de que el inmueble requiera adaptaciones, te indicaremos qué actuaciones serían necesarias, pero no ejecutamos obras.' }
    ]
  }
];
