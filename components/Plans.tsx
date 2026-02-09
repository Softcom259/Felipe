
import React, { useState } from 'react';
import { Plus, Package, Edit2, Trash2, CheckCircle2, XCircle, Search, Info } from 'lucide-react';
import { MOCK_PLANS } from '../constants';
import { Plan } from '../types';
import AddPlanModal from './AddPlanModal';

const Plans: React.FC = () => {
  const [plans, setPlans] = useState<Plan[]>(MOCK_PLANS);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [planToEdit, setPlanToEdit] = useState<Plan | null>(null);

  const handleSavePlan = (planData: Plan) => {
    if (planToEdit) {
      // Modo Edição
      setPlans(plans.map(p => p.id === planData.id ? planData : p));
    } else {
      // Modo Criação
      setPlans([...plans, planData]);
    }
    setPlanToEdit(null);
  };

  const handleEditClick = (plan: Plan) => {
    setPlanToEdit(plan);
    setIsModalOpen(true);
  };

  const handleDeletePlan = (id: string) => {
    if (window.confirm('Tem certeza que deseja excluir este plano? Esta ação não pode ser desfeita.')) {
      setPlans(plans.filter(p => p.id !== id));
    }
  };

  const toggleStatus = (id: string) => {
    setPlans(plans.map(p => p.id === id ? { ...p, active: !p.active } : p));
  };

  const filteredPlans = plans.filter(p => 
    p.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6 animate-fadeIn">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Gestão de Planos</h1>
          <p className="text-slate-500">Configure as modalidades de assinatura e valores do seu Dojo.</p>
        </div>
        <button 
          onClick={() => {
            setPlanToEdit(null);
            setIsModalOpen(true);
          }}
          className="flex items-center gap-2 px-6 py-3 bg-indigo-600 text-white rounded-xl hover:bg-indigo-700 transition-all shadow-md font-bold active:scale-95"
        >
          <Plus size={20} />
          <span>Criar Novo Plano</span>
        </button>
      </div>

      {/* Toolbar */}
      <div className="bg-white p-4 border border-slate-200 rounded-2xl flex items-center gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
          <input 
            type="text" 
            placeholder="Buscar plano por nome..."
            className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500/20 transition-all"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <div className="hidden sm:flex items-center gap-2 text-xs font-bold text-slate-400 px-4">
          <Info size={14} />
          <span>{filteredPlans.length} PLANOS DISPONÍVEIS</span>
        </div>
      </div>

      {/* Plans Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredPlans.length > 0 ? (
          filteredPlans.map((plan) => (
            <div 
              key={plan.id} 
              className={`bg-white border-2 rounded-3xl p-6 transition-all group relative overflow-hidden flex flex-col h-full ${
                plan.active ? 'border-slate-100 hover:border-indigo-100 hover:shadow-xl' : 'border-slate-100 opacity-75'
              }`}
            >
              {!plan.active && (
                <div className="absolute top-4 right-4 z-10">
                  <span className="bg-slate-100 text-slate-500 text-[10px] font-black uppercase px-2 py-1 rounded-lg border border-slate-200">
                    Inativo
                  </span>
                </div>
              )}

              <div className="flex items-center gap-4 mb-6">
                <div className={`w-12 h-12 rounded-2xl flex items-center justify-center ${
                  plan.active ? 'bg-indigo-50 text-indigo-600' : 'bg-slate-100 text-slate-400'
                }`}>
                  <Package size={24} />
                </div>
                <div>
                  <h3 className="font-bold text-slate-900 group-hover:text-indigo-600 transition-colors">{plan.name}</h3>
                  <p className="text-xs text-slate-400 font-medium">{plan.duration}</p>
                </div>
              </div>

              <div className="mb-6 flex-1">
                <div className="flex items-baseline gap-1">
                  <span className="text-slate-400 text-sm font-bold">R$</span>
                  <span className="text-4xl font-black text-slate-900">
                    {plan.price.toLocaleString('pt-BR', { minimumFractionDigits: 0 })}
                  </span>
                  <span className="text-slate-400 text-xs font-bold uppercase">/ período</span>
                </div>
                
                <ul className="mt-6 space-y-3">
                   <BenefitItem active={plan.active} text="Acesso livre ao Dojo" />
                   <BenefitItem active={plan.active} text="App do Aluno incluso" />
                   <BenefitItem active={plan.active} text="Seguro Atleta opcional" />
                </ul>
              </div>

              <div className="pt-6 border-t border-slate-50 flex items-center justify-between gap-3">
                <div className="flex gap-2">
                  <button 
                    onClick={() => handleEditClick(plan)}
                    className="p-2 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-xl transition-all"
                    title="Editar Plano"
                  >
                    <Edit2 size={18} />
                  </button>
                  <button 
                    onClick={() => handleDeletePlan(plan.id)}
                    className="p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-xl transition-all"
                    title="Excluir Plano"
                  >
                    <Trash2 size={18} />
                  </button>
                </div>
                
                <button 
                  onClick={() => toggleStatus(plan.id)}
                  className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                    plan.active 
                      ? 'bg-amber-50 text-amber-600 hover:bg-amber-100' 
                      : 'bg-green-50 text-green-600 hover:bg-green-100'
                  }`}
                >
                  {plan.active ? (
                    <><XCircle size={14} /> Pausar Plano</>
                  ) : (
                    <><CheckCircle2 size={14} /> Reativar</>
                  )}
                </button>
              </div>
            </div>
          ))
        ) : (
          <div className="col-span-full py-20 text-center bg-slate-50 rounded-3xl border-2 border-dashed border-slate-200">
            <Package className="mx-auto text-slate-300 mb-4" size={48} />
            <p className="text-slate-500 font-medium">Nenhum plano encontrado.</p>
          </div>
        )}
      </div>

      <AddPlanModal 
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false);
          setPlanToEdit(null);
        }}
        onAdd={handleSavePlan}
        planToEdit={planToEdit}
      />
    </div>
  );
};

const BenefitItem = ({ text, active }: { text: string, active: boolean }) => (
  <li className="flex items-center gap-2 text-sm text-slate-600">
    <CheckCircle2 size={16} className={active ? "text-green-500" : "text-slate-300"} />
    <span>{text}</span>
  </li>
);

export default Plans;
