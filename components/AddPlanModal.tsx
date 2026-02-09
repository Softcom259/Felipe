
import React, { useState, useEffect } from 'react';
import { X, Save, Package, DollarSign, Clock } from 'lucide-react';
import { Plan } from '../types';

interface AddPlanModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAdd: (plan: Plan) => void;
  planToEdit?: Plan | null;
}

const AddPlanModal: React.FC<AddPlanModalProps> = ({ isOpen, onClose, onAdd, planToEdit }) => {
  const [formData, setFormData] = useState({
    name: '',
    price: '',
    duration: '30 dias',
    description: ''
  });

  // Efeito para preencher o formulário quando estiver em modo de edição
  useEffect(() => {
    if (planToEdit) {
      setFormData({
        name: planToEdit.name,
        price: planToEdit.price.toString(),
        duration: planToEdit.duration,
        description: '' // A interface Plan não possui descrição no momento, deixamos em branco ou poderíamos expandir o tipo
      });
    } else {
      setFormData({ name: '', price: '', duration: '30 dias', description: '' });
    }
  }, [planToEdit, isOpen]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const planData: Plan = {
      id: planToEdit ? planToEdit.id : Math.random().toString(36).substr(2, 9),
      name: formData.name,
      price: parseFloat(formData.price),
      duration: formData.duration,
      active: planToEdit ? planToEdit.active : true
    };
    onAdd(planData);
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/60 z-[100] flex items-center justify-center p-4 backdrop-blur-md">
      <div className="bg-white w-full max-w-md rounded-3xl shadow-2xl overflow-hidden animate-slideUp">
        <div className="bg-indigo-600 p-6 text-white flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-white/20 rounded-lg">
              <Package size={24} />
            </div>
            <div>
              <h3 className="text-xl font-bold">{planToEdit ? 'Editar Plano' : 'Novo Plano'}</h3>
              <p className="text-indigo-100 text-xs font-medium uppercase tracking-wider">Configuração de Assinatura</p>
            </div>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-white/20 rounded-xl transition-colors">
            <X size={24} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-5">
          <div className="space-y-4">
            <div className="space-y-1">
              <label className="text-sm font-bold text-slate-700 ml-1">Nome do Plano</label>
              <input
                required
                type="text"
                placeholder="Ex: Plano Black, Trimestral..."
                className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
                value={formData.name}
                onChange={e => setFormData({ ...formData, name: e.target.value })}
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="text-sm font-bold text-slate-700 ml-1">Valor (R$)</label>
                <div className="relative">
                  <DollarSign className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
                  <input
                    required
                    type="number"
                    step="0.01"
                    placeholder="0,00"
                    className="w-full pl-9 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
                    value={formData.price}
                    onChange={e => setFormData({ ...formData, price: e.target.value })}
                  />
                </div>
              </div>
              <div className="space-y-1">
                <label className="text-sm font-bold text-slate-700 ml-1">Duração</label>
                <div className="relative">
                  <Clock className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
                  <select
                    className="w-full pl-9 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none appearance-none"
                    value={formData.duration}
                    onChange={e => setFormData({ ...formData, duration: e.target.value })}
                  >
                    <option value="30 dias">30 dias</option>
                    <option value="90 dias">90 dias</option>
                    <option value="180 dias">180 dias</option>
                    <option value="365 dias">365 dias</option>
                  </select>
                </div>
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-sm font-bold text-slate-700 ml-1">Descrição / Benefícios</label>
              <textarea
                placeholder="Ex: Acesso livre, Kimono incluso..."
                className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none h-24 resize-none"
                value={formData.description}
                onChange={e => setFormData({ ...formData, description: e.target.value })}
              />
            </div>
          </div>

          <div className="flex gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 px-4 py-3 border border-slate-200 text-slate-600 font-bold rounded-xl hover:bg-slate-50 transition-all"
            >
              Cancelar
            </button>
            <button
              type="submit"
              className="flex-[2] px-4 py-3 bg-indigo-600 text-white font-bold rounded-xl hover:bg-indigo-700 transition-all flex items-center justify-center gap-2 shadow-lg shadow-indigo-100"
            >
              <Save size={20} />
              {planToEdit ? 'Atualizar Plano' : 'Salvar Plano'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddPlanModal;
