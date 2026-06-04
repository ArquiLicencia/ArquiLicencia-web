export interface Zone {
  id: string;
  slug: string;
  title: string;
  description: string;
  heroSubtitle: string;
  category: string;
}

export const zones: Zone[] = [
  {
    id: 'madrid',
    slug: 'madrid',
    title: 'ArquiLicencia Madrid',
    description: 'Expertos en la redacción de documentación técnica para licencias VUT, actividades y proyectos urbanísticos en toda la Comunidad de Madrid.',
    heroSubtitle: 'Documentación Técnica en Madrid',
    category: 'Madrid'
  },
  {
    id: 'cyl',
    slug: 'castilla-y-león',
    title: 'ArquiLicencia Castilla y León',
    description: 'Servicios de ingeniería y arquitectura especializados en memorias y planos para trámites urbanísticos en Segovia, Valladolid, Burgos y el resto de la comunidad.',
    heroSubtitle: 'Documentación Técnica en Castilla y León',
    category: 'Castilla y León'
  },
  {
    id: 'cantabria',
    slug: 'cantabria',
    title: 'ArquiLicencia Cantabria',
    description: 'Preparamos la documentación técnica necesaria para tus aperturas de negocio y proyectos de cambio de uso en Santander, Torrelavega y toda Cantabria.',
    heroSubtitle: 'Documentación Técnica en Cantabria',
    category: 'Cantabria'
  },
  {
    id: 'clm',
    slug: 'castilla-la-mancha',
    title: 'ArquiLicencia Castilla-La Mancha',
    description: 'Redacción técnica profesional para licencias y urbanismo en Toledo, Guadalajara, Cuenca, Ciudad Real y Albacete.',
    heroSubtitle: 'Documentación Técnica en Castilla-La Mancha',
    category: 'Castilla-La Mancha'
  },
  {
    id: 'segovia',
    slug: 'segovia',
    title: 'ArquiLicencia Segovia',
    description: 'Expertos en la redacción de documentación técnica para licencias, segregaciones y cambios de uso de viviendas o locales en Segovia.',
    heroSubtitle: 'Documentación Técnica en Segovia',
    category: 'Segovia'
  }
];
