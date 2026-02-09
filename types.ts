
export enum View {
  DASHBOARD = 'DASHBOARD',
  STUDENTS = 'STUDENTS',
  FINANCIAL = 'FINANCIAL',
  PLANS = 'PLANS',
  REPORTS = 'REPORTS',
  SETTINGS = 'SETTINGS',
  STUDENT_PORTAL = 'STUDENT_PORTAL'
}

export type UserRole = 'ADMIN' | 'INSTRUCTOR' | 'RECEPTION' | 'STUDENT';

export interface StaffMember {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  active: boolean;
  units: string[]; // IDs das unidades que pode acessar
  lastLogin?: string;
}

export interface Unit {
  id: string;
  name: string;
  city: string;
  lat: number;
  lng: number;
}

export interface Student {
  id: string;
  athleteId: string;
  unitId: string;
  name: string;
  email: string;
  phone: string;
  age: number;
  birthDate?: string;
  cpf?: string;
  status: 'Ativo' | 'Atrasado' | 'Inativo';
  belt: string;
  lastPresence: string;
  weight?: number;
  height?: number;
  modality: string;
  emergencyContact?: string;
}

export interface Transaction {
  id: string;
  unitId: string;
  description: string;
  value: number;
  date: string;
  type: 'Receita' | 'Despesa';
  category: string;
  status: 'Pago' | 'Pendente' | 'Atrasado';
  studentId?: string;
}

export interface Plan {
  id: string;
  name: string;
  price: number;
  duration: string;
  active: boolean;
}
