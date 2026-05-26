export const reservations = [
  {
    id: 'R-2026-0411',
    guest: 'Familia Hoffmann',
    email: 'p.hoffmann@altamont.de',
    residence: 'Main Villa',
    checkIn: '2026-06-11',
    checkOut: '2026-06-15',
    nights: 4,
    pax: 12,
    status: 'confirmed',
    total: 142500,
    notes: 'Llegan vuelo LH-498 · solicitan parrillero día de llegada'
  },
  {
    id: 'R-2026-0412',
    guest: 'Sasha Petrov',
    email: 's.petrov@volna.ru',
    residence: 'Luxe Loft',
    checkIn: '2026-06-13',
    checkOut: '2026-06-19',
    nights: 6,
    pax: 2,
    status: 'in-house',
    total: 53400,
    notes: 'Aniversario · Secret Room contratado'
  },
  {
    id: 'R-2026-0413',
    guest: 'Tom & Maya Carter',
    email: 'tcarter@blackline.com',
    residence: 'Main Villa',
    checkIn: '2026-06-21',
    checkOut: '2026-06-24',
    nights: 3,
    pax: 8,
    status: 'confirmed',
    total: 92000,
    notes: 'Final Mundial · vista pirotecnia confirmada'
  },
  {
    id: 'R-2026-0414',
    guest: 'Familia Ortega',
    email: 'l.ortega@grupotres.mx',
    residence: 'Main Villa',
    checkIn: '2026-07-02',
    checkOut: '2026-07-05',
    nights: 3,
    pax: 14,
    status: 'pending',
    total: 0,
    notes: 'Esperando depósito 50%'
  },
  {
    id: 'R-2026-0415',
    guest: 'Catalina Ríos',
    email: 'cata@rios-co.com',
    residence: 'Luxe Loft',
    checkIn: '2026-06-09',
    checkOut: '2026-06-10',
    nights: 1,
    pax: 1,
    status: 'completed',
    total: 8900,
    notes: ''
  }
];

export const getReservationByGuest = (email) =>
  reservations.find(r => r.email === email);
