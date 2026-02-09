
import React, { useState } from 'react';
import { X, UserPlus, Save, User, Mail, Phone, Calendar, Award, Shield, Weight, Ruler, Activity } from 'lucide-react';
import { Student } from '../types';

interface AddStudentModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAdd: (student: Student) => void;
  // Added unitId to props to link the new student to the current unit
  unitId: string;
}

const BELTS = ['Branca', 'Amarela', 'Laranja', 'Verde', 'Azul', 'Roxa', 'Marrom', 'Preta'];
const MODALITIES = ['Jiu Jitsu', 'Muay Thai', 'Judô', 'Karatê', 'MMA', 'Boxe'];

const AddStudentModal: React.FC<AddStudentModalProps> = ({ isOpen, onClose, onAdd, unitId }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    cpf: '',
    birthDate: '',
    belt: 'Branca',
    modality: 'Jiu Jitsu',
    weight: '',
    height: '',
    emergencyContact: ''
  });

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Gerador de Registro Simples
    const year = new Date().getFullYear().toString().slice(-2);
    const randomNum = Math.floor(1000 + Math.random() * 9000);
    const athleteId = `AT-${year}-${randomNum}`;

    // Fix: Added unitId property which is required by the Student interface
    const newStudent: Student = {
      id: Math.random().toString(36).substr(2, 9),
      athleteId: athleteId,
      unitId: unitId,
      name: formData.name,
      email: formData.email,
      phone: formData.phone.replace(/\D/g, ''),
      cpf: formData.cpf,
      birthDate: formData.birthDate,
      age: formData.birthDate ? new Date().getFullYear() - new Date(formData.birthDate).getFullYear() : 0,
      belt: formData.belt,
      modality: formData.modality,
      weight: formData.weight ? parseFloat(formData.weight) : undefined,
      height: formData.height ? parseFloat(formData.height) : undefined,
      emergencyContact: formData.emergencyContact,
      status: 'Ativo',
      lastPresence: new Date().toISOString().split('T')[0]
    };
    
    onAdd(newStudent);
    setFormData({ name: '', email: '', phone: '', cpf: '', birthDate: '', belt: 'Branca', modality: 'Jiu Jitsu', weight: '', height: '', emergencyContact: '' });
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/60 z-[100] flex items-center justify-center p-4 backdrop-blur-md overflow-y-auto">
      <div className="bg-white w-full max-w-2xl rounded-3xl shadow-2xl my-8 overflow-hidden animate-slideUp">
        {/* Header */}
        <div className="bg-indigo-600 p-8 text-white relative">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-white/20 rounded-2xl">
              <UserPlus size={32} />
            </div>
            <div>
              <h3 className="text-2xl font-bold">Registro de Atleta</h3>
              <p className="text-indigo-100 text-sm">Preencha a ficha técnica oficial do novo membro</p>
            </div>
          </div>
          <button onClick={onClose} className="absolute top-8 right-8 p-2 hover:bg-white/20 rounded-xl transition-colors">
            <X size={24} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-8 space-y-8 max-h-[70vh] overflow-y-auto">
          {/* Seção 1: Dados Pessoais */}
          <div className="space-y-4">
            <h4 className="flex items-center gap-2 text-indigo-600 font-bold uppercase tracking-wider text-xs">
              <User size={14} /> Informações Pessoais
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="col-span-1 md:col-span-2 space-y-1">
                <label className="text-xs font-bold text-slate-500 ml-1">Nome Completo</label>
                <input
                  required
                  type="text"
                  className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
                  value={formData.name}
                  onChange={e => setFormData({ ...formData, name: e.target.value })}
                />
              </div>
              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-500 ml-1">E-mail de Contato</label>
                <input
                  required
                  type="email"
                  className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
                  value={formData.email}
                  onChange={e => setFormData({ ...formData, email: e.target.value })}
                />
              </div>
              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-500 ml-1">WhatsApp</label>
                <input
                  required
                  type="text"
                  placeholder="(00) 00000-0000"
                  className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
                  value={formData.phone}
                  onChange={e => setFormData({ ...formData, phone: e.target.value })}
                />
              </div>
              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-500 ml-1">CPF</label>
                <input
                  type="text"
                  placeholder="000.000.000-00"
                  className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
                  value={formData.cpf}
                  onChange={e => setFormData({ ...formData, cpf: e.target.value })}
                />
              </div>
              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-500 ml-1">Data de Nascimento</label>
                <input
                  required
                  type="date"
                  className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
                  value={formData.birthDate}
                  onChange={e => setFormData({ ...formData, birthDate: e.target.value })}
                />
              </div>
            </div>
          </div>

          {/* Seção 2: Ficha Técnica */}
          <div className="space-y-4 pt-4 border-t border-slate-100">
            <h4 className="flex items-center gap-2 text-indigo-600 font-bold uppercase tracking-wider text-xs">
              <Shield size={14} /> Ficha Técnica do Atleta
            </h4>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="col-span-2 space-y-1">
                <label className="text-xs font-bold text-slate-500 ml-1">Modalidade</label>
                <select
                  className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none appearance-none"
                  value={formData.modality}
                  onChange={e => setFormData({ ...formData, modality: e.target.value })}
                >
                  {MODALITIES.map(m => <option key={m} value={m}>{m}</option>)}
                </select>
              </div>
              <div className="col-span-2 space-y-1">
                <label className="text-xs font-bold text-slate-500 ml-1">Graduação / Faixa</label>
                <select
                  className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none appearance-none"
                  value={formData.belt}
                  onChange={e => setFormData({ ...formData, belt: e.target.value })}
                >
                  {BELTS.map(belt => <option key={belt} value={belt}>{belt}</option>)}
                </select>
              </div>
              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-500 ml-1 flex items-center gap-1"><Weight size={10} /> Peso (kg)</label>
                <input
                  type="number"
                  step="0.1"
                  className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none"
                  value={formData.weight}
                  onChange={e => setFormData({ ...formData, weight: e.target.value })}
                />
              </div>
              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-500 ml-1 flex items-center gap-1"><Ruler size={10} /> Altura (m)</label>
                <input
                  type="number"
                  step="0.01"
                  className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none"
                  value={formData.height}
                  onChange={e => setFormData({ ...formData, height: e.target.value })}
                />
              </div>
            </div>
          </div>

          {/* Seção 3: Emergência e Saúde */}
          <div className="space-y-4 pt-4 border-t border-slate-100">
            <h4 className="flex items-center gap-2 text-red-600 font-bold uppercase tracking-wider text-xs">
              <Activity size={14} /> Saúde e Emergência
            </h4>
            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-500 ml-1">Contato de Emergência (Nome e Tel)</label>
              <textarea
                className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none h-20"
                placeholder="Ex: Esposa Maria - (11) 98888-7777"
                value={formData.emergencyContact}
                onChange={e => setFormData({ ...formData, emergencyContact: e.target.value })}
              />
            </div>
          </div>

          {/* Actions */}
          <div className="flex gap-4 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 px-6 py-4 border border-slate-200 text-slate-600 font-bold rounded-2xl hover:bg-slate-50 transition-all"
            >
              Cancelar
            </button>
            <button
              type="submit"
              className="flex-[2] px-6 py-4 bg-indigo-600 text-white font-bold rounded-2xl hover:bg-indigo-700 transition-all flex items-center justify-center gap-3 shadow-xl shadow-indigo-100 active:scale-95"
            >
              <Save size={20} />
              Confirmar Registro de Atleta
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddStudentModal;
