export type UserType = 'titular' | 'dependente';
export type PersonType = 'fisica' | 'juridica';
export type PlanType = 'familiar' | 'empresarial';
export type PlanStatus = 'ativo' | 'inativo';

export interface Plan {
  id: string;
  name: string;
  price: number;
  type: PlanType;
  coverage: string;
}

export interface User {
  id: string;
  name: string;
  cpf: string;
  birthDate: string;
  phone: string;
  email: string;
  cardId: string;
  photoUrl?: string;
  personType: PersonType;
  userType: UserType;
  planId: string;
  status: PlanStatus;
  dependents: User[];
  validity: string;
}

export interface Doctor {
  id: string;
  name: string;
  specialty: string;
  crm: string;
  photoUrl: string;
  availableHours: string[];
}

export interface Procedure {
  id: string;
  name: string;
  description: string;
  price: number;
  specialtyLinked: string;
}

export interface Appointment {
  id: string;
  userId: string;
  doctorId: string;
  procedureId: string;
  date: string;
  time: string;
  notes?: string;
  status: 'pending' | 'confirmed';
}