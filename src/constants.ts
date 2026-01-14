import { Doctor, Plan, Procedure, User } from "../types";

export const MOCK_PLANS: Plan[] = [
  { id: 'p1', name: 'Mais Vida Básico', price: 89.90, type: 'familiar', coverage: 'Consultas + Exames Simples' },
  { id: 'p2', name: 'Mais Vida Plus', price: 149.90, type: 'familiar', coverage: 'Consultas + Exames + Odonto' },
  { id: 'p3', name: 'Mais Vida Corp', price: 69.90, type: 'empresarial', coverage: 'Completo (Empresarial)' },
];

export const MOCK_DOCTORS: Doctor[] = [
  { 
    id: 'd1', 
    name: 'Dr. Roberto Alves', 
    specialty: 'Cardiologia', 
    crm: 'CRM/SP 123456', 
    photoUrl: 'https://picsum.photos/seed/doc1/200/200',
    availableHours: ['09:00', '10:00', '14:00', '16:00']
  },
  { 
    id: 'd2', 
    name: 'Dra. Helena Souza', 
    specialty: 'Dermatologia', 
    crm: 'CRM/SP 654321', 
    photoUrl: 'https://picsum.photos/seed/doc2/200/200',
    availableHours: ['08:00', '11:00', '13:00', '15:30']
  },
  { 
    id: 'd3', 
    name: 'Dr. Lucas Mendes', 
    specialty: 'Ortopedia', 
    crm: 'CRM/SP 789012', 
    photoUrl: 'https://picsum.photos/seed/doc3/200/200',
    availableHours: ['09:30', '10:30', '16:30']
  },
  { 
    id: 'd4', 
    name: 'Dra. Julia Costa', 
    specialty: 'Pediatria', 
    crm: 'CRM/SP 345678', 
    photoUrl: 'https://picsum.photos/seed/doc4/200/200',
    availableHours: ['08:00', '09:00', '10:00', '11:00']
  },
];

export const MOCK_PROCEDURES: Procedure[] = [
  { id: 'pr1', name: 'Consulta Eletiva', description: 'Consulta padrão em consultório', price: 150.00, specialtyLinked: 'Todas' },
  { id: 'pr2', name: 'Eletrocardiograma', description: 'Exame cardíaco de rotina', price: 80.00, specialtyLinked: 'Cardiologia' },
  { id: 'pr3', name: 'Limpeza de Pele', description: 'Procedimento estético facial', price: 120.00, specialtyLinked: 'Dermatologia' },
  { id: 'pr4', name: 'Raio-X', description: 'Radiografia simples', price: 90.00, specialtyLinked: 'Ortopedia' },
];

export const MOCK_USER: User = {
  id: 'u1',
  name: 'João da Silva',
  cpf: '123.456.789-00',
  birthDate: '1985-05-20',
  phone: '(11) 98765-4321',
  email: 'joao.silva@email.com',
  cardId: 'MV-998877',
  personType: 'fisica',
  userType: 'titular',
  planId: 'p2',
  status: 'ativo',
  validity: '05/2026',
  photoUrl: 'https://picsum.photos/seed/user1/200/200',
  dependents: [
    {
      id: 'u2',
      name: 'Maria da Silva',
      cpf: '987.654.321-11',
      birthDate: '2015-08-10',
      phone: '(11) 98765-4321',
      email: '',
      cardId: 'MV-998877-01',
      personType: 'fisica',
      userType: 'dependente',
      planId: 'p2',
      status: 'ativo',
      validity: '05/2026',
      photoUrl: 'https://picsum.photos/seed/user2/200/200',
      dependents: []
    }
  ]
};

export const CLINIC_WHATSAPP = '556692292358'; // Mock number