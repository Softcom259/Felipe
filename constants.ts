
import { Student, Transaction, Plan, Unit, StaffMember } from './types';

export const MOCK_UNITS: Unit[] = [
  { id: 'u1', name: 'Dojo Fênix - Matriz', city: 'São Paulo', lat: -23.5505, lng: -46.6333 },
  { id: 'u2', name: 'Dojo Fênix - Sul', city: 'Curitiba', lat: -25.4290, lng: -49.2671 },
];

export const MOCK_STAFF: StaffMember[] = [
  { id: 's1', name: 'Enio Santos', email: 'enio@dojo.com', role: 'ADMIN', active: true, units: ['u1', 'u2'], lastLogin: '2024-05-20T10:00:00Z' },
  { id: 's2', name: 'Ricardo Silva', email: 'ricardo@dojo.com', role: 'INSTRUCTOR', active: true, units: ['u1'], lastLogin: '2024-05-19T14:30:00Z' },
  { id: 's3', name: 'Ana Oliveira', email: 'ana@dojo.com', role: 'RECEPTION', active: true, units: ['u1', 'u2'], lastLogin: '2024-05-20T08:15:00Z' },
];

export const MOCK_STUDENTS: Student[] = [
  { id: '1', unitId: 'u1', athleteId: 'AT-24-001', name: 'Thales Henrique', email: 'thales@email.com', phone: '5511999999999', age: 15, status: 'Ativo', belt: 'Branca', lastPresence: '2024-05-15', modality: 'Jiu Jitsu', weight: 65, height: 1.70 },
  { id: '2', unitId: 'u1', athleteId: 'AT-24-002', name: 'Theo Ribeiro', email: 'theo@email.com', phone: '5511988888888', age: 10, status: 'Atrasado', belt: 'Amarela', lastPresence: '2024-05-10', modality: 'Jiu Jitsu', weight: 35, height: 1.40 },
  { id: '3', unitId: 'u2', athleteId: 'AT-24-003', name: 'Maria Ramos', email: 'maria@email.com', phone: '5511977777777', age: 28, status: 'Ativo', belt: 'Azul', lastPresence: '2024-05-18', modality: 'Muay Thai', weight: 62, height: 1.65 },
  { id: '4', unitId: 'u1', athleteId: 'AT-24-004', name: 'Alison Gouveia', email: 'alison@email.com', phone: '5511966666666', age: 34, status: 'Ativo', belt: 'Marrom', lastPresence: '2024-05-12', modality: 'Jiu Jitsu', weight: 88, height: 1.82 },
  { id: '5', unitId: 'u2', athleteId: 'AT-24-005', name: 'Enio Roberto', email: 'enio@email.com', phone: '5511955555555', age: 42, status: 'Inativo', belt: 'Preta', lastPresence: '2023-12-20', modality: 'Jiu Jitsu', weight: 95, height: 1.78 },
];

export const MOCK_TRANSACTIONS: Transaction[] = [
  { id: 't1', unitId: 'u1', description: 'Mensalidade Thales', value: 120, date: '2024-05-15', type: 'Receita', category: 'Mensalidade', status: 'Pago', studentId: '1' },
  { id: 't2', unitId: 'u1', description: 'Aluguel CT', value: 1500, date: '2024-05-05', type: 'Despesa', category: 'Aluguel', status: 'Pago' },
  { id: 't3', unitId: 'u2', description: 'Energia Elétrica', value: 250, date: '2024-05-10', type: 'Despesa', category: 'Energia', status: 'Pago' },
  { id: 't4', unitId: 'u1', description: 'Venda Kimono', value: 450, date: '2024-05-12', type: 'Receita', category: 'Produtos', status: 'Pago' },
  { id: 't5', unitId: 'u1', description: 'Internet', value: 100, date: '2024-05-08', type: 'Despesa', category: 'Serviços', status: 'Pago' },
  { id: 't6', unitId: 'u1', description: 'Mensalidade Theo', value: 120, date: '2024-05-01', type: 'Receita', category: 'Mensalidade', status: 'Atrasado', studentId: '2' },
  { id: 't7', unitId: 'u2', description: 'Mensalidade Maria', value: 150, date: '2024-05-20', type: 'Receita', category: 'Mensalidade', status: 'Pendente', studentId: '3' },
];

export const MOCK_PLANS: Plan[] = [
  { id: 'p1', name: 'Mensal', price: 150, duration: '30 dias', active: true },
  { id: 'p2', name: 'Trimestral', price: 400, duration: '90 dias', active: true },
  { id: 'p3', name: 'Semestral', price: 750, duration: '180 dias', active: true },
  { id: 'p4', name: 'Familiar (3 pessoas)', price: 350, duration: '30 dias', active: true },
];

export const getStatsByUnit = (unitId: string) => {
  const students = MOCK_STUDENTS.filter(s => s.unitId === unitId);
  const transactions = MOCK_TRANSACTIONS.filter(t => t.unitId === unitId);
  
  const received = transactions.filter(t => t.type === 'Receita' && t.status === 'Pago').reduce((acc, curr) => acc + curr.value, 0);
  const expenses = transactions.filter(t => t.type === 'Despesa').reduce((acc, curr) => acc + curr.value, 0);
  
  return {
    monthlyBalance: received - expenses,
    received,
    expenses,
    activeStudents: students.filter(s => s.status === 'Ativo').length,
    absentees: students.filter(s => s.status === 'Inativo').length,
    retentionRate: 95
  };
};
