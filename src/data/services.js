// STADIX — Catálogo completo de servicios
// Fuente: Estructura Servicios Stadix

export const services = [
  // ============== LIFESTYLE & RESIDENCES ==============
  // 1. Residencias Privadas
  {
    id: 'res-main-villa',
    line: 'lifestyle',
    category: 'Residencias Privadas',
    name: 'Stadix Main Villa',
    subtitle: 'Nuestra joya a 600m del Estadio Azteca',
    description: 'Casa de lujo de 450m² de construcción, 5 recámaras, capacidad para 12-15 personas y jardín de 350m² con vista a la pirotecnia.',
    price: 28500,
    unit: 'noche',
    image: 'villa',
    tags: ['5 recámaras', '12-15 personas', 'Jardín 350m²'],
    active: true,
    bookable: true
  },
  {
    id: 'res-luxe-loft',
    line: 'lifestyle',
    category: 'Residencias Privadas',
    name: 'Stadix Luxe Loft',
    subtitle: 'Espacio independiente de alta gama',
    description: 'Moderno, íntimo, ideal para 4 personas. Privacidad total y acabados de autor.',
    price: 8900,
    unit: 'noche',
    image: 'loft',
    tags: ['4 personas', 'Moderno', 'Independiente'],
    active: true,
    bookable: true
  },
  // 2. Gastronómicas e In-House
  {
    id: 'gas-naro-masterclass',
    line: 'lifestyle',
    category: 'Gastronómicas In-House',
    name: 'Naro Masterclass Privada',
    subtitle: 'Arte culinario en casa',
    description: 'Clase interactiva de 3 horas con chefs de experiencia internacional y cena maridaje.',
    price: 12500,
    unit: 'experiencia',
    image: 'naro',
    tags: ['3 horas', 'Chef internacional', 'Maridaje'],
    active: true,
    bookable: true
  },
  {
    id: 'gas-tailgate',
    line: 'lifestyle',
    category: 'Gastronómicas In-House',
    name: 'Stadix Tailgate & Grill',
    subtitle: 'Maestro parrillero privado',
    description: 'Servicio de parrillero en nuestro asador del jardín; ideal para la previa o el post-partido.',
    price: 4800,
    unit: 'evento',
    image: 'grill',
    tags: ['Jardín', 'Pre/post-partido'],
    active: true,
    bookable: true
  },
  {
    id: 'gas-morning',
    line: 'lifestyle',
    category: 'Gastronómicas In-House',
    name: 'Morning Recovery',
    subtitle: 'Desayunos tradicionales mexicanos',
    description: 'Preparados al momento en la comodidad de la casa con los insumos de tu despensa.',
    price: 650,
    unit: 'persona',
    image: 'breakfast',
    tags: ['Tradicional', 'Al momento'],
    active: true,
    bookable: true
  },
  {
    id: 'gas-secret-room',
    line: 'lifestyle',
    category: 'Gastronómicas In-House',
    name: 'The Secret Room',
    subtitle: 'Speakeasy Experience',
    description: 'Nuestra barra oculta dentro de la propiedad. Alta mixología de autor accesible solo mediante contraseña secreta.',
    price: 2400,
    unit: 'persona',
    image: 'secret',
    tags: ['Speakeasy', 'Contraseña', 'Mixología'],
    active: true,
    bookable: true,
    secret: true
  },
  {
    id: 'gas-box-lunch',
    line: 'lifestyle',
    category: 'Gastronómicas In-House',
    name: 'Game-Day Box Lunch',
    subtitle: 'Gourmet listo para el estadio',
    description: 'Alimentos gourmet prácticos y listos para llevar al estadio.',
    price: 890,
    unit: 'persona',
    image: 'box',
    tags: ['Para llevar', 'Game-Day'],
    active: true,
    bookable: true
  },
  // 3. Bienestar, Salud & Concierge
  {
    id: 'well-yoga',
    line: 'lifestyle',
    category: 'Bienestar & Salud',
    name: 'Wellness Studio',
    subtitle: 'Yoga & Pilates privado en el jardín',
    description: 'Clases privadas de Yoga y Pilates en el jardín de 350m². Instructor certificado.',
    price: 1800,
    unit: 'clase',
    image: 'yoga',
    tags: ['Privado', 'Jardín'],
    active: true,
    bookable: true
  },
  {
    id: 'well-spa',
    line: 'lifestyle',
    category: 'Bienestar & Salud',
    name: 'Stadix Spa',
    subtitle: 'Masajes en habitación o jardín',
    description: 'Masajes relajantes y de recuperación deportiva. Servicio completamente in-house.',
    price: 2200,
    unit: 'sesión',
    image: 'spa',
    tags: ['In-house', 'Recuperación'],
    active: true,
    bookable: true
  },
  {
    id: 'conc-fridge',
    line: 'lifestyle',
    category: 'Concierge',
    name: 'Pre-Arrival Fridge Stocking',
    subtitle: 'Llenado de despensa previo a la llegada',
    description: 'Tu despensa lista con todo lo que pediste antes de cruzar la puerta. Servicio con 20% fee.',
    price: 0,
    unit: 'consumo + 20%',
    image: 'fridge',
    tags: ['Pre-arrival', '+20% fee'],
    active: true,
    bookable: true
  },
  {
    id: 'conc-laundry',
    line: 'lifestyle',
    category: 'Concierge',
    name: 'Lavandería Premium',
    subtitle: 'Lavado, doblado y planchado por docena',
    description: 'Servicio premium de lavandería con devolución impecable.',
    price: 480,
    unit: 'docena',
    image: 'laundry',
    tags: ['Por docena'],
    active: true,
    bookable: true
  },
  {
    id: 'conc-boutique',
    line: 'lifestyle',
    category: 'Celebraciones',
    name: 'Celebraciones Boutique',
    subtitle: 'Bodas, bautizos y aniversarios íntimos',
    description: 'Celebraciones íntimas utilizando el jardín y terrazas como un escape privado.',
    price: 0,
    unit: 'cotización',
    image: 'boutique',
    tags: ['Bodas', 'Íntimo', 'A medida'],
    active: true,
    bookable: false
  },
  // 4. Exploración
  {
    id: 'tour-wine',
    line: 'lifestyle',
    category: 'Tours VIP Externos',
    name: 'Ruta del Vino & Ecoturismo',
    subtitle: 'Viajes organizados de aventura o enología',
    description: 'Experiencias certificadas de día completo. Traslado y guía privado incluidos.',
    price: 4500,
    unit: 'persona',
    image: 'wine',
    tags: ['Día completo', 'Certificado'],
    active: true,
    bookable: true
  },
  {
    id: 'tour-polanco',
    line: 'lifestyle',
    category: 'Tours VIP Externos',
    name: 'Polanco Top Dining',
    subtitle: 'Reservas garantizadas',
    description: 'Acceso a los restaurantes más exclusivos de Polanco con reserva confirmada.',
    price: 850,
    unit: 'gestión',
    image: 'polanco',
    tags: ['Reservas VIP'],
    active: true,
    bookable: true
  },

  // ============== BUSINESS & PRODUCTIONS ==============
  // 1. Venue Corporativo
  {
    id: 'biz-day-pass',
    line: 'business',
    category: 'Venue Corporativo',
    name: 'Corporate Retreats & Team Building',
    subtitle: 'Day Pass — renta de propiedad por día',
    description: 'Renta para juntas de consejo, dinámicas de integración y capacitaciones de alto impacto que conectan los patios, la casa y el jardín.',
    price: 65000,
    unit: 'día',
    image: 'retreat',
    tags: ['Day Pass', 'Hasta 80 pax'],
    active: true,
    bookable: true
  },
  // 2. Producción Integral
  {
    id: 'biz-360',
    line: 'business',
    category: 'Producción (by Kaivo)',
    name: 'Coordinación 360°',
    subtitle: 'Planeación, operación y logística',
    description: 'Para convenciones, seminarios y espectaculares cenas de fin de año. Equipo Kaivo dedicado.',
    price: 0,
    unit: 'cotización',
    image: 'production',
    tags: ['Powered by Kaivo'],
    active: true,
    bookable: false
  },
  {
    id: 'biz-av',
    line: 'business',
    category: 'Producción (by Kaivo)',
    name: 'Infraestructura Audiovisual',
    subtitle: 'Audio, iluminación, LED, DJs y mapping',
    description: 'Audio profesional, iluminación arquitectónica, pantallas LED, DJs y mapping. Renta de mobiliario premium adaptado a cualquier concepto.',
    price: 0,
    unit: 'cotización',
    image: 'av',
    tags: ['LED', 'Mapping', 'Mobiliario'],
    active: true,
    bookable: false
  },
  {
    id: 'biz-memoria',
    line: 'business',
    category: 'Producción (by Kaivo)',
    name: 'Memoria Corporativa',
    subtitle: 'Foto, video, cabinas y cámaras 360°',
    description: 'Cobertura con fotografía y video profesional, cabinas de fotos y cámaras 360°.',
    price: 18000,
    unit: 'evento',
    image: 'memoria',
    tags: ['Foto + Video', '360°'],
    active: true,
    bookable: false
  },
  // 3. Catering Corporativo
  {
    id: 'biz-jornadas',
    line: 'business',
    category: 'Catering Corporativo',
    name: 'Jornadas de Trabajo',
    subtitle: 'Coffee Break · Working Lunch · Barras temáticas',
    description: 'Coffee Break continuo, Working Lunch y barras temáticas de especialidad (mesas de quesos, charcutería, pan y vino).',
    price: 950,
    unit: 'persona/día',
    image: 'coffee',
    tags: ['Coffee', 'Lunch', 'Barras'],
    active: true,
    bookable: false
  },
  {
    id: 'biz-banquetes',
    line: 'business',
    category: 'Catering Corporativo',
    name: 'Alta Cocina Empresarial',
    subtitle: 'Banquetes diseñados a la medida',
    description: 'Menús elegantes de 3 y 4 tiempos, barras deli, sushi y pastas.',
    price: 2400,
    unit: 'persona',
    image: 'banquete',
    tags: ['3-4 tiempos', 'Sushi', 'Deli'],
    active: true,
    bookable: false
  },
  // 4. Brand Experience
  {
    id: 'biz-brand',
    line: 'business',
    category: 'Brand Experience',
    name: 'Experiencias de Marca',
    subtitle: 'Stands, exhibidores y materiales',
    description: 'Diseño, producción y montaje de stands, exhibidores y materiales de exhibición a nivel nacional.',
    price: 0,
    unit: 'cotización',
    image: 'brand',
    tags: ['Nacional', 'Stands'],
    active: true,
    bookable: false
  },
  {
    id: 'biz-launch',
    line: 'business',
    category: 'Brand Experience',
    name: 'Lanzamientos Estelares',
    subtitle: 'Inauguraciones, pasarelas y foros',
    description: 'Coordinación impecable para inauguraciones comerciales, pasarelas de moda, foros y presentaciones de producto de alta gama.',
    price: 0,
    unit: 'cotización',
    image: 'launch',
    tags: ['Inauguraciones', 'Pasarelas'],
    active: true,
    bookable: false
  },
  {
    id: 'biz-activations',
    line: 'business',
    category: 'Brand Experience',
    name: 'Activaciones de Impacto',
    subtitle: 'Sampling y experiencias B2B',
    description: 'Estrategias dinámicas de sampling y experiencias B2B memorables para clientes y proveedores.',
    price: 0,
    unit: 'cotización',
    image: 'activation',
    tags: ['Sampling', 'B2B'],
    active: true,
    bookable: false
  },
  // 5. Logística & VIP
  {
    id: 'biz-gala',
    line: 'business',
    category: 'Logística & VIP',
    name: 'Cócteles Institucionales',
    subtitle: 'Cenas de gala y aniversarios',
    description: 'Capacidad demostrada para operar cenas de gala y aniversarios para embajadas, congresos gubernamentales o fundaciones prestigiosas en Stadix o sedes externas exclusivas (museos, centros culturales).',
    price: 0,
    unit: 'cotización',
    image: 'gala',
    tags: ['Gala', 'Embajadas', 'Off-site'],
    active: true,
    bookable: false
  },
  {
    id: 'biz-lifestyle-mgmt',
    line: 'business',
    category: 'Logística & VIP',
    name: 'Lifestyle Management Corporativo',
    subtitle: 'Traslados VIP, agendas y kick-offs',
    description: 'Traslados ejecutivos VIP (opción a blindaje), gestión de agendas culturales, visitas privadas a recintos y viajes de incentivo corporativos (Kick offs).',
    price: 0,
    unit: 'cotización',
    image: 'vip',
    tags: ['Blindaje opcional', 'Kick offs'],
    active: true,
    bookable: false
  }
];

export const getServicesByLine = (line) => services.filter(s => s.line === line);
export const getServiceById = (id) => services.find(s => s.id === id);
export const getCategoriesByLine = (line) => {
  const cats = [...new Set(services.filter(s => s.line === line).map(s => s.category))];
  return cats;
};
