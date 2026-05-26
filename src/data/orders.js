export const initialOrders = [
  {
    id: 'O-3411',
    reservationId: 'R-2026-0412',
    guest: 'Sasha Petrov',
    serviceId: 'gas-secret-room',
    serviceName: 'The Secret Room',
    qty: 2,
    scheduledFor: '2026-05-26T22:00',
    status: 'requested',
    notes: 'Aniversario. Sin maní.',
    createdAt: '2026-05-26T15:14',
    provider: null
  },
  {
    id: 'O-3410',
    reservationId: 'R-2026-0412',
    guest: 'Sasha Petrov',
    serviceId: 'well-spa',
    serviceName: 'Stadix Spa — Masaje deportivo',
    qty: 1,
    scheduledFor: '2026-05-26T17:30',
    status: 'confirmed',
    notes: 'En habitación.',
    createdAt: '2026-05-26T11:02',
    provider: 'Spa Atelier MX'
  },
  {
    id: 'O-3409',
    reservationId: 'R-2026-0411',
    guest: 'Familia Hoffmann',
    serviceId: 'gas-tailgate',
    serviceName: 'Tailgate & Grill',
    qty: 12,
    scheduledFor: '2026-06-11T19:00',
    status: 'confirmed',
    notes: 'Cortes premium, vino tinto.',
    createdAt: '2026-05-25T20:11',
    provider: 'El Maestro Asador'
  },
  {
    id: 'O-3408',
    reservationId: 'R-2026-0412',
    guest: 'Sasha Petrov',
    serviceId: 'gas-morning',
    serviceName: 'Morning Recovery',
    qty: 2,
    scheduledFor: '2026-05-26T09:00',
    status: 'completed',
    notes: 'Chilaquiles verdes + huevos.',
    createdAt: '2026-05-25T22:40',
    provider: 'Cocina In-House'
  },
  {
    id: 'O-3407',
    reservationId: 'R-2026-0411',
    guest: 'Familia Hoffmann',
    serviceId: 'conc-fridge',
    serviceName: 'Pre-Arrival Fridge Stocking',
    qty: 1,
    scheduledFor: '2026-06-10T16:00',
    status: 'in-progress',
    notes: 'Lista enviada por correo. Total estimado $7,200 + 20%.',
    createdAt: '2026-05-22T10:00',
    provider: 'Mercato Privado'
  },
  {
    id: 'O-3406',
    reservationId: 'R-2026-0411',
    guest: 'Familia Hoffmann',
    serviceId: 'well-yoga',
    serviceName: 'Wellness Studio — Yoga',
    qty: 4,
    scheduledFor: '2026-06-12T08:00',
    status: 'requested',
    notes: '',
    createdAt: '2026-05-26T08:30',
    provider: null
  }
];

export const statusLabel = {
  requested: 'Solicitado',
  confirmed: 'Confirmado',
  'in-progress': 'En curso',
  completed: 'Completado',
  cancelled: 'Cancelado'
};

export const statusColor = {
  requested: 'badge-warn',
  confirmed: 'badge',
  'in-progress': 'badge-graphite',
  completed: 'badge-success',
  cancelled: 'badge-error'
};
