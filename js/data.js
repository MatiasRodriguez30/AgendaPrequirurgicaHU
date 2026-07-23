// ============================================================
// DATA MOCK — Agenda Prequirúrgica Hospital Universitario
// ============================================================

const MOCK_USER = {
  username: 'admin',
  password: 'admin123',
  fullName: 'María González',
  role: 'Administrativo'
};

// Cirujanos disponibles
const SURGEONS = [
  'Dr. Paulo Martínez',
  'Dra. Laura Sánchez',
  'Dr. Ricardo Gómez',
  'Dr. Alejandro Ruiz',
  'Dra. Carolina López'
];

// Estados posibles de cada ítem del checklist
const ITEM_STATUS = {
  PENDING: 'pending',        // Pendiente — no se subió nada
  IN_REVIEW: 'in_review',    // En revisión — subió archivo, espera aprobación
  VERIFIED: 'verified',      // Verificado — aprobado por admin
  REJECTED: 'rejected'       // Rechazado — admin rechazó, debe resubir
};

// Obras sociales
const OBRAS_SOCIALES = [
  'OSEP',
  'OSDE',
  'Swiss Medical',
  'Galeno',
  'Medifé',
  'Particular',
  'PAMI',
  'Accord Salud'
];

// Helper: genera fecha relativa a hoy
function daysFromNow(days, hour = 8, minute = 0) {
  const d = new Date();
  d.setDate(d.getDate() + days);
  d.setHours(hour, minute, 0, 0);
  return d.toISOString();
}

// Helper: genera fecha pasada
function daysAgo(days) {
  const d = new Date();
  d.setDate(d.getDate() - days);
  d.setHours(10, 30, 0, 0);
  return d.toISOString();
}

// Pacientes mockeados con variedad de estados
const PATIENTS = [
  {
    id: 1,
    firstName: 'Juan Carlos',
    lastName: 'Fernández',
    dni: '28.456.789',
    obraSocial: 'OSEP',
    phone: '261-4567890',
    email: 'jcfernandez@email.com',
    surgeryDate: daysFromNow(1, 7, 30),
    surgeryType: 'Colecistectomía laparoscópica',
    surgeon: 'Dr. Paulo Martínez',
    operatingRoom: 'Quirófano 3',
    checklist: {
      bloodWork: { status: ITEM_STATUS.VERIFIED, file: 'analisis_fernandez.pdf', updatedAt: daysAgo(5), verifiedBy: 'María González' },
      preAnesthetic: { status: ITEM_STATUS.VERIFIED, file: null, updatedAt: daysAgo(4), verifiedBy: 'María González' },
      surgicalRisk: { status: ITEM_STATUS.IN_REVIEW, file: 'riesgo_fernandez.pdf', updatedAt: daysAgo(1), verifiedBy: null },
      socialWorkAuth: { status: ITEM_STATUS.VERIFIED, file: 'autorizacion_fernandez.pdf', updatedAt: daysAgo(3), verifiedBy: 'María González' },
      feesPaid: { status: ITEM_STATUS.PENDING, file: null, updatedAt: null, verifiedBy: null }
    },
    log: [
      { action: 'Cirugía programada', user: 'María González', date: daysAgo(10) },
      { action: 'Análisis de sangre verificado', user: 'María González', date: daysAgo(5) },
      { action: 'Consulta preanestésica verificada', user: 'María González', date: daysAgo(4) },
      { action: 'Autorización de obra social verificada', user: 'María González', date: daysAgo(3) },
      { action: 'Riesgo quirúrgico subido — en revisión', user: 'Paciente', date: daysAgo(1) }
    ]
  },
  {
    id: 2,
    firstName: 'Ana María',
    lastName: 'López',
    dni: '32.123.456',
    obraSocial: 'OSDE',
    phone: '261-5551234',
    email: 'amlopez@email.com',
    surgeryDate: daysFromNow(1, 10, 0),
    surgeryType: 'Hernioplastía inguinal',
    surgeon: 'Dra. Laura Sánchez',
    operatingRoom: 'Quirófano 1',
    checklist: {
      bloodWork: { status: ITEM_STATUS.VERIFIED, file: 'analisis_lopez.pdf', updatedAt: daysAgo(7), verifiedBy: 'María González' },
      preAnesthetic: { status: ITEM_STATUS.VERIFIED, file: null, updatedAt: daysAgo(6), verifiedBy: 'María González' },
      surgicalRisk: { status: ITEM_STATUS.VERIFIED, file: 'riesgo_lopez.pdf', updatedAt: daysAgo(5), verifiedBy: 'María González' },
      socialWorkAuth: { status: ITEM_STATUS.VERIFIED, file: 'autorizacion_lopez.pdf', updatedAt: daysAgo(4), verifiedBy: 'María González' },
      feesPaid: { status: ITEM_STATUS.VERIFIED, file: 'recibo_lopez.pdf', updatedAt: daysAgo(3), verifiedBy: 'María González' }
    },
    log: [
      { action: 'Cirugía programada', user: 'María González', date: daysAgo(14) },
      { action: 'Análisis de sangre verificado', user: 'María González', date: daysAgo(7) },
      { action: 'Consulta preanestésica verificada', user: 'María González', date: daysAgo(6) },
      { action: 'Riesgo quirúrgico verificado', user: 'María González', date: daysAgo(5) },
      { action: 'Autorización de obra social verificada', user: 'María González', date: daysAgo(4) },
      { action: 'Honorarios pagados — verificado', user: 'María González', date: daysAgo(3) }
    ]
  },
  {
    id: 3,
    firstName: 'Roberto',
    lastName: 'Díaz',
    dni: '25.789.012',
    obraSocial: 'Particular',
    phone: '261-4443322',
    email: 'rdiaz@email.com',
    surgeryDate: daysFromNow(2, 8, 0),
    surgeryType: 'Artroscopía de rodilla',
    surgeon: 'Dr. Ricardo Gómez',
    operatingRoom: 'Quirófano 2',
    checklist: {
      bloodWork: { status: ITEM_STATUS.PENDING, file: null, updatedAt: null, verifiedBy: null },
      preAnesthetic: { status: ITEM_STATUS.PENDING, file: null, updatedAt: null, verifiedBy: null },
      surgicalRisk: { status: ITEM_STATUS.PENDING, file: null, updatedAt: null, verifiedBy: null },
      socialWorkAuth: { status: ITEM_STATUS.VERIFIED, file: null, updatedAt: daysAgo(2), verifiedBy: 'María González' },
      feesPaid: { status: ITEM_STATUS.PENDING, file: null, updatedAt: null, verifiedBy: null }
    },
    log: [
      { action: 'Cirugía programada', user: 'María González', date: daysAgo(8) },
      { action: 'Autorización N/A (Particular) — verificada', user: 'María González', date: daysAgo(2) }
    ]
  },
  {
    id: 4,
    firstName: 'Lucía',
    lastName: 'Morales',
    dni: '35.654.321',
    obraSocial: 'Swiss Medical',
    phone: '261-6667788',
    email: 'lmorales@email.com',
    surgeryDate: daysFromNow(3, 9, 30),
    surgeryType: 'Tiroidectomía total',
    surgeon: 'Dr. Paulo Martínez',
    operatingRoom: 'Quirófano 3',
    checklist: {
      bloodWork: { status: ITEM_STATUS.VERIFIED, file: 'analisis_morales.pdf', updatedAt: daysAgo(4), verifiedBy: 'María González' },
      preAnesthetic: { status: ITEM_STATUS.IN_REVIEW, file: 'preanestesica_morales.pdf', updatedAt: daysAgo(1), verifiedBy: null },
      surgicalRisk: { status: ITEM_STATUS.VERIFIED, file: 'riesgo_morales.pdf', updatedAt: daysAgo(3), verifiedBy: 'María González' },
      socialWorkAuth: { status: ITEM_STATUS.IN_REVIEW, file: 'autorizacion_morales.pdf', updatedAt: daysAgo(0), verifiedBy: null },
      feesPaid: { status: ITEM_STATUS.PENDING, file: null, updatedAt: null, verifiedBy: null }
    },
    log: [
      { action: 'Cirugía programada', user: 'María González', date: daysAgo(12) },
      { action: 'Análisis de sangre verificado', user: 'María González', date: daysAgo(4) },
      { action: 'Riesgo quirúrgico verificado', user: 'María González', date: daysAgo(3) },
      { action: 'Consulta preanestésica subida — en revisión', user: 'Paciente', date: daysAgo(1) },
      { action: 'Autorización de obra social subida — en revisión', user: 'Paciente', date: daysAgo(0) }
    ]
  },
  {
    id: 5,
    firstName: 'Martín',
    lastName: 'Gutiérrez',
    dni: '30.987.654',
    obraSocial: 'Galeno',
    phone: '261-3332211',
    email: 'mgutierrez@email.com',
    surgeryDate: daysFromNow(3, 14, 0),
    surgeryType: 'Apendicectomía programada',
    surgeon: 'Dra. Laura Sánchez',
    operatingRoom: 'Quirófano 1',
    checklist: {
      bloodWork: { status: ITEM_STATUS.VERIFIED, file: 'analisis_gutierrez.pdf', updatedAt: daysAgo(6), verifiedBy: 'María González' },
      preAnesthetic: { status: ITEM_STATUS.VERIFIED, file: null, updatedAt: daysAgo(5), verifiedBy: 'María González' },
      surgicalRisk: { status: ITEM_STATUS.VERIFIED, file: 'riesgo_gutierrez.pdf', updatedAt: daysAgo(4), verifiedBy: 'María González' },
      socialWorkAuth: { status: ITEM_STATUS.VERIFIED, file: 'autorizacion_gutierrez.pdf', updatedAt: daysAgo(3), verifiedBy: 'María González' },
      feesPaid: { status: ITEM_STATUS.VERIFIED, file: 'recibo_gutierrez.pdf', updatedAt: daysAgo(2), verifiedBy: 'María González' }
    },
    log: [
      { action: 'Cirugía programada', user: 'María González', date: daysAgo(15) },
      { action: 'Todos los ítems completados', user: 'María González', date: daysAgo(2) }
    ]
  },
  {
    id: 6,
    firstName: 'Sofía',
    lastName: 'Peralta',
    dni: '33.111.222',
    obraSocial: 'Medifé',
    phone: '261-8889900',
    email: 'speralta@email.com',
    surgeryDate: daysFromNow(4, 8, 0),
    surgeryType: 'Mastectomía parcial',
    surgeon: 'Dr. Alejandro Ruiz',
    operatingRoom: 'Quirófano 4',
    checklist: {
      bloodWork: { status: ITEM_STATUS.VERIFIED, file: 'analisis_peralta.pdf', updatedAt: daysAgo(3), verifiedBy: 'María González' },
      preAnesthetic: { status: ITEM_STATUS.VERIFIED, file: null, updatedAt: daysAgo(2), verifiedBy: 'María González' },
      surgicalRisk: { status: ITEM_STATUS.IN_REVIEW, file: 'riesgo_peralta.pdf', updatedAt: daysAgo(0), verifiedBy: null },
      socialWorkAuth: { status: ITEM_STATUS.PENDING, file: null, updatedAt: null, verifiedBy: null },
      feesPaid: { status: ITEM_STATUS.PENDING, file: null, updatedAt: null, verifiedBy: null }
    },
    log: [
      { action: 'Cirugía programada', user: 'María González', date: daysAgo(10) },
      { action: 'Análisis de sangre verificado', user: 'María González', date: daysAgo(3) },
      { action: 'Consulta preanestésica verificada', user: 'María González', date: daysAgo(2) },
      { action: 'Riesgo quirúrgico subido — en revisión', user: 'Paciente', date: daysAgo(0) }
    ]
  },
  {
    id: 7,
    firstName: 'Carlos',
    lastName: 'Mendoza',
    dni: '27.333.444',
    obraSocial: 'PAMI',
    phone: '261-1112233',
    email: 'cmendoza@email.com',
    surgeryDate: daysFromNow(5, 11, 0),
    surgeryType: 'Reemplazo total de cadera',
    surgeon: 'Dr. Ricardo Gómez',
    operatingRoom: 'Quirófano 2',
    checklist: {
      bloodWork: { status: ITEM_STATUS.REJECTED, file: 'analisis_mendoza_v1.pdf', updatedAt: daysAgo(2), verifiedBy: 'María González' },
      preAnesthetic: { status: ITEM_STATUS.PENDING, file: null, updatedAt: null, verifiedBy: null },
      surgicalRisk: { status: ITEM_STATUS.PENDING, file: null, updatedAt: null, verifiedBy: null },
      socialWorkAuth: { status: ITEM_STATUS.IN_REVIEW, file: 'autorizacion_mendoza.pdf', updatedAt: daysAgo(1), verifiedBy: null },
      feesPaid: { status: ITEM_STATUS.PENDING, file: null, updatedAt: null, verifiedBy: null }
    },
    log: [
      { action: 'Cirugía programada', user: 'María González', date: daysAgo(14) },
      { action: 'Análisis de sangre rechazado — valores incompletos', user: 'María González', date: daysAgo(2) },
      { action: 'Autorización de obra social subida — en revisión', user: 'Paciente', date: daysAgo(1) }
    ]
  },
  {
    id: 8,
    firstName: 'Valentina',
    lastName: 'Ríos',
    dni: '36.555.666',
    obraSocial: 'OSEP',
    phone: '261-9998877',
    email: 'vrios@email.com',
    surgeryDate: daysFromNow(5, 7, 30),
    surgeryType: 'Cesárea programada',
    surgeon: 'Dra. Carolina López',
    operatingRoom: 'Quirófano 5',
    checklist: {
      bloodWork: { status: ITEM_STATUS.VERIFIED, file: 'analisis_rios.pdf', updatedAt: daysAgo(5), verifiedBy: 'María González' },
      preAnesthetic: { status: ITEM_STATUS.VERIFIED, file: null, updatedAt: daysAgo(4), verifiedBy: 'María González' },
      surgicalRisk: { status: ITEM_STATUS.VERIFIED, file: 'riesgo_rios.pdf', updatedAt: daysAgo(3), verifiedBy: 'María González' },
      socialWorkAuth: { status: ITEM_STATUS.VERIFIED, file: 'autorizacion_rios.pdf', updatedAt: daysAgo(2), verifiedBy: 'María González' },
      feesPaid: { status: ITEM_STATUS.VERIFIED, file: 'recibo_rios.pdf', updatedAt: daysAgo(1), verifiedBy: 'María González' }
    },
    log: [
      { action: 'Cirugía programada', user: 'María González', date: daysAgo(20) },
      { action: 'Todos los ítems completados', user: 'María González', date: daysAgo(1) }
    ]
  },
  {
    id: 9,
    firstName: 'Diego',
    lastName: 'Navarro',
    dni: '29.777.888',
    obraSocial: 'Accord Salud',
    phone: '261-4445566',
    email: 'dnavarro@email.com',
    surgeryDate: daysFromNow(6, 9, 0),
    surgeryType: 'Septoplastía',
    surgeon: 'Dr. Alejandro Ruiz',
    operatingRoom: 'Quirófano 1',
    checklist: {
      bloodWork: { status: ITEM_STATUS.IN_REVIEW, file: 'analisis_navarro.pdf', updatedAt: daysAgo(0), verifiedBy: null },
      preAnesthetic: { status: ITEM_STATUS.PENDING, file: null, updatedAt: null, verifiedBy: null },
      surgicalRisk: { status: ITEM_STATUS.PENDING, file: null, updatedAt: null, verifiedBy: null },
      socialWorkAuth: { status: ITEM_STATUS.PENDING, file: null, updatedAt: null, verifiedBy: null },
      feesPaid: { status: ITEM_STATUS.PENDING, file: null, updatedAt: null, verifiedBy: null }
    },
    log: [
      { action: 'Cirugía programada', user: 'María González', date: daysAgo(7) },
      { action: 'Análisis de sangre subido — en revisión', user: 'Paciente', date: daysAgo(0) }
    ]
  },
  {
    id: 10,
    firstName: 'Camila',
    lastName: 'Torres',
    dni: '34.999.000',
    obraSocial: 'OSDE',
    phone: '261-7776655',
    email: 'ctorres@email.com',
    surgeryDate: daysFromNow(6, 14, 30),
    surgeryType: 'Cirugía de cataratas',
    surgeon: 'Dra. Carolina López',
    operatingRoom: 'Quirófano 3',
    checklist: {
      bloodWork: { status: ITEM_STATUS.VERIFIED, file: 'analisis_torres.pdf', updatedAt: daysAgo(4), verifiedBy: 'María González' },
      preAnesthetic: { status: ITEM_STATUS.VERIFIED, file: null, updatedAt: daysAgo(3), verifiedBy: 'María González' },
      surgicalRisk: { status: ITEM_STATUS.VERIFIED, file: 'riesgo_torres.pdf', updatedAt: daysAgo(2), verifiedBy: 'María González' },
      socialWorkAuth: { status: ITEM_STATUS.IN_REVIEW, file: 'autorizacion_torres.pdf', updatedAt: daysAgo(0), verifiedBy: null },
      feesPaid: { status: ITEM_STATUS.PENDING, file: null, updatedAt: null, verifiedBy: null }
    },
    log: [
      { action: 'Cirugía programada', user: 'María González', date: daysAgo(12) },
      { action: 'Análisis de sangre verificado', user: 'María González', date: daysAgo(4) },
      { action: 'Consulta preanestésica verificada', user: 'María González', date: daysAgo(3) },
      { action: 'Riesgo quirúrgico verificado', user: 'María González', date: daysAgo(2) },
      { action: 'Autorización de obra social subida — en revisión', user: 'Paciente', date: daysAgo(0) }
    ]
  },
  {
    id: 11,
    firstName: 'Gabriel',
    lastName: 'Acosta',
    dni: '31.222.333',
    obraSocial: 'Swiss Medical',
    phone: '261-2223344',
    email: 'gacosta@email.com',
    surgeryDate: daysFromNow(7, 8, 0),
    surgeryType: 'Varicocelectomía',
    surgeon: 'Dr. Paulo Martínez',
    operatingRoom: 'Quirófano 2',
    checklist: {
      bloodWork: { status: ITEM_STATUS.VERIFIED, file: 'analisis_acosta.pdf', updatedAt: daysAgo(6), verifiedBy: 'María González' },
      preAnesthetic: { status: ITEM_STATUS.VERIFIED, file: null, updatedAt: daysAgo(5), verifiedBy: 'María González' },
      surgicalRisk: { status: ITEM_STATUS.VERIFIED, file: 'riesgo_acosta.pdf', updatedAt: daysAgo(4), verifiedBy: 'María González' },
      socialWorkAuth: { status: ITEM_STATUS.VERIFIED, file: 'autorizacion_acosta.pdf', updatedAt: daysAgo(3), verifiedBy: 'María González' },
      feesPaid: { status: ITEM_STATUS.VERIFIED, file: 'recibo_acosta.pdf', updatedAt: daysAgo(2), verifiedBy: 'María González' }
    },
    log: [
      { action: 'Cirugía programada', user: 'María González', date: daysAgo(18) },
      { action: 'Todos los ítems completados', user: 'María González', date: daysAgo(2) }
    ]
  },
  {
    id: 12,
    firstName: 'Florencia',
    lastName: 'Vega',
    dni: '37.444.555',
    obraSocial: 'Galeno',
    phone: '261-5554433',
    email: 'fvega@email.com',
    surgeryDate: daysFromNow(7, 11, 30),
    surgeryType: 'Laparoscopía diagnóstica',
    surgeon: 'Dra. Laura Sánchez',
    operatingRoom: 'Quirófano 1',
    checklist: {
      bloodWork: { status: ITEM_STATUS.PENDING, file: null, updatedAt: null, verifiedBy: null },
      preAnesthetic: { status: ITEM_STATUS.PENDING, file: null, updatedAt: null, verifiedBy: null },
      surgicalRisk: { status: ITEM_STATUS.PENDING, file: null, updatedAt: null, verifiedBy: null },
      socialWorkAuth: { status: ITEM_STATUS.PENDING, file: null, updatedAt: null, verifiedBy: null },
      feesPaid: { status: ITEM_STATUS.PENDING, file: null, updatedAt: null, verifiedBy: null }
    },
    log: [
      { action: 'Cirugía programada', user: 'María González', date: daysAgo(3) }
    ]
  },
  {
    id: 13,
    firstName: 'Ignacio',
    lastName: 'Herrera',
    dni: '26.666.777',
    obraSocial: 'OSEP',
    phone: '261-8887766',
    email: 'iherrera@email.com',
    surgeryDate: daysFromNow(8, 7, 30),
    surgeryType: 'Amigdalectomía',
    surgeon: 'Dr. Alejandro Ruiz',
    operatingRoom: 'Quirófano 4',
    checklist: {
      bloodWork: { status: ITEM_STATUS.VERIFIED, file: 'analisis_herrera.pdf', updatedAt: daysAgo(5), verifiedBy: 'María González' },
      preAnesthetic: { status: ITEM_STATUS.IN_REVIEW, file: 'preanestesica_herrera.pdf', updatedAt: daysAgo(0), verifiedBy: null },
      surgicalRisk: { status: ITEM_STATUS.PENDING, file: null, updatedAt: null, verifiedBy: null },
      socialWorkAuth: { status: ITEM_STATUS.PENDING, file: null, updatedAt: null, verifiedBy: null },
      feesPaid: { status: ITEM_STATUS.PENDING, file: null, updatedAt: null, verifiedBy: null }
    },
    log: [
      { action: 'Cirugía programada', user: 'María González', date: daysAgo(10) },
      { action: 'Análisis de sangre verificado', user: 'María González', date: daysAgo(5) },
      { action: 'Consulta preanestésica subida — en revisión', user: 'Paciente', date: daysAgo(0) }
    ]
  },
  {
    id: 14,
    firstName: 'Mariana',
    lastName: 'Castro',
    dni: '38.888.999',
    obraSocial: 'Medifé',
    phone: '261-1119988',
    email: 'mcastro@email.com',
    surgeryDate: daysFromNow(9, 10, 0),
    surgeryType: 'Histerectomía laparoscópica',
    surgeon: 'Dra. Carolina López',
    operatingRoom: 'Quirófano 5',
    checklist: {
      bloodWork: { status: ITEM_STATUS.VERIFIED, file: 'analisis_castro.pdf', updatedAt: daysAgo(7), verifiedBy: 'María González' },
      preAnesthetic: { status: ITEM_STATUS.VERIFIED, file: null, updatedAt: daysAgo(6), verifiedBy: 'María González' },
      surgicalRisk: { status: ITEM_STATUS.VERIFIED, file: 'riesgo_castro.pdf', updatedAt: daysAgo(5), verifiedBy: 'María González' },
      socialWorkAuth: { status: ITEM_STATUS.VERIFIED, file: 'autorizacion_castro.pdf', updatedAt: daysAgo(4), verifiedBy: 'María González' },
      feesPaid: { status: ITEM_STATUS.IN_REVIEW, file: 'recibo_castro.pdf', updatedAt: daysAgo(0), verifiedBy: null }
    },
    log: [
      { action: 'Cirugía programada', user: 'María González', date: daysAgo(20) },
      { action: 'Análisis de sangre verificado', user: 'María González', date: daysAgo(7) },
      { action: 'Consulta preanestésica verificada', user: 'María González', date: daysAgo(6) },
      { action: 'Riesgo quirúrgico verificado', user: 'María González', date: daysAgo(5) },
      { action: 'Autorización de obra social verificada', user: 'María González', date: daysAgo(4) },
      { action: 'Comprobante de honorarios subido — en revisión', user: 'Paciente', date: daysAgo(0) }
    ]
  },
  {
    id: 15,
    firstName: 'Tomás',
    lastName: 'Romero',
    dni: '33.000.111',
    obraSocial: 'Particular',
    phone: '261-6665544',
    email: 'tromero@email.com',
    surgeryDate: daysFromNow(10, 8, 0),
    surgeryType: 'Rinoplastía',
    surgeon: 'Dr. Alejandro Ruiz',
    operatingRoom: 'Quirófano 1',
    checklist: {
      bloodWork: { status: ITEM_STATUS.PENDING, file: null, updatedAt: null, verifiedBy: null },
      preAnesthetic: { status: ITEM_STATUS.PENDING, file: null, updatedAt: null, verifiedBy: null },
      surgicalRisk: { status: ITEM_STATUS.PENDING, file: null, updatedAt: null, verifiedBy: null },
      socialWorkAuth: { status: ITEM_STATUS.VERIFIED, file: null, updatedAt: daysAgo(1), verifiedBy: 'María González' },
      feesPaid: { status: ITEM_STATUS.PENDING, file: null, updatedAt: null, verifiedBy: null }
    },
    log: [
      { action: 'Cirugía programada', user: 'María González', date: daysAgo(5) },
      { action: 'Autorización N/A (Particular) — verificada', user: 'María González', date: daysAgo(1) }
    ]
  }
];

// Nombres legibles de los ítems del checklist
const CHECKLIST_LABELS = {
  bloodWork: 'Análisis de sangre y electro',
  preAnesthetic: 'Consulta preanestésica',
  surgicalRisk: 'Riesgo quirúrgico',
  socialWorkAuth: 'Autorización de obra social',
  feesPaid: 'Honorarios pagados'
};

// Íconos para cada ítem
const CHECKLIST_ICONS = {
  bloodWork: 'bi-droplet',
  preAnesthetic: 'bi-heart-pulse',
  surgicalRisk: 'bi-shield-check',
  socialWorkAuth: 'bi-file-earmark-check',
  feesPaid: 'bi-cash-stack'
};

// Funciones utilitarias
function getPatientSemaphore(patient) {
  const statuses = Object.values(patient.checklist).map(item => item.status);
  const total = statuses.length;
  const verified = statuses.filter(s => s === ITEM_STATUS.VERIFIED).length;

  if (verified === total) return 'green';
  if (verified === 0 && statuses.every(s => s === ITEM_STATUS.PENDING || s === ITEM_STATUS.REJECTED)) return 'red';
  return 'yellow';
}

function getCompletedCount(patient) {
  return Object.values(patient.checklist).filter(item => item.status === ITEM_STATUS.VERIFIED).length;
}

function getTotalItems() {
  return Object.keys(CHECKLIST_LABELS).length;
}

function hasItemsInReview(patient) {
  return Object.values(patient.checklist).some(item => item.status === ITEM_STATUS.IN_REVIEW);
}

function getItemsInReview(patient) {
  const items = [];
  for (const [key, item] of Object.entries(patient.checklist)) {
    if (item.status === ITEM_STATUS.IN_REVIEW) {
      items.push({ key, ...item, label: CHECKLIST_LABELS[key] });
    }
  }
  return items;
}

function formatDate(isoString) {
  if (!isoString) return '—';
  const d = new Date(isoString);
  return d.toLocaleDateString('es-AR', { day: '2-digit', month: '2-digit', year: 'numeric' });
}

function formatDateTime(isoString) {
  if (!isoString) return '—';
  const d = new Date(isoString);
  return d.toLocaleDateString('es-AR', { day: '2-digit', month: '2-digit', year: 'numeric' }) + ' ' +
         d.toLocaleTimeString('es-AR', { hour: '2-digit', minute: '2-digit' });
}

function formatSurgeryDate(isoString) {
  const d = new Date(isoString);
  const day = d.toLocaleDateString('es-AR', { weekday: 'short', day: '2-digit', month: '2-digit' });
  const time = d.toLocaleTimeString('es-AR', { hour: '2-digit', minute: '2-digit' });
  return { day, time };
}

function getDaysUntilSurgery(isoString) {
  const now = new Date();
  now.setHours(0, 0, 0, 0);
  const surgery = new Date(isoString);
  surgery.setHours(0, 0, 0, 0);
  const diff = Math.ceil((surgery - now) / (1000 * 60 * 60 * 24));
  return diff;
}

function getStatusLabel(status) {
  switch (status) {
    case ITEM_STATUS.PENDING: return 'Pendiente';
    case ITEM_STATUS.IN_REVIEW: return 'En revisión';
    case ITEM_STATUS.VERIFIED: return 'Verificado';
    case ITEM_STATUS.REJECTED: return 'Rechazado';
    default: return status;
  }
}

function getStatusBadgeClasses(status) {
  switch (status) {
    case ITEM_STATUS.PENDING: return 'bg-gray-100 text-gray-600 border border-gray-200';
    case ITEM_STATUS.IN_REVIEW: return 'bg-amber-50 text-amber-700 border border-amber-200';
    case ITEM_STATUS.VERIFIED: return 'bg-emerald-50 text-emerald-700 border border-emerald-200';
    case ITEM_STATUS.REJECTED: return 'bg-red-50 text-red-700 border border-red-200';
    default: return 'bg-gray-100 text-gray-600';
  }
}
