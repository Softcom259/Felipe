
import React, { useState, useMemo } from 'react';
import { DollarSign, ArrowDownRight, ArrowUpRight, Filter, Download, Plus, MessageCircle } from 'lucide-react';
import { MOCK_TRANSACTIONS, MOCK_STUDENTS, getStatsByUnit } from '../constants';
import MessageModal from './MessageModal';
import { Transaction, Student } from '../types';

interface FinancialProps {
  unitId: string;
}

const Financial: React.FC<FinancialProps> = ({ unitId }) => {
  const [selectedStudentForMessage, setSelectedStudentForMessage] = useState<Student | null>(null);

  const stats = useMemo(() => getStatsByUnit(unitId), [unitId]);
  
  const filteredTransactions = useMemo(() => {
    return MOCK_TRANSACTIONS.filter(t => t.unitId === unitId);
  }, [unitId]);

  const handleCobrar = (transaction: Transaction) => {
    if (transaction.studentId) {
      const student = MOCK_STUDENTS.find(s => s.id === transaction.studentId);
      if (student) {
        setSelectedStudentForMessage(student);
      }
    }
  };

  const getStatusStyles = (status: Transaction['status']) => {
    switch (status) {
      case 'Pago':
        return 'bg-green-100 text-green-700';
      case 'Atrasado':
        return 'bg-red-100 text-red-700';
      case 'Pendente':
      default:
        return 'bg-amber-100 text-amber-700';
    }
  };

  return (
    <div className="space-y-6 animate-fadeIn" key={unitId}>
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Financeiro</h1>
          <p className="text-slate-500">Fluxo de caixa da unidade selecionada.</p>
        </div>
        <div className="flex gap-3">
           <button className="flex items-center gap-2 px-4 py-3 border border-indigo-600 text-indigo-600 font-semibold rounded-xl hover:bg-indigo-50 transition-all">
            <Plus size={20} />
            <span>Nova Receita</span>
          </button>
          <button className="flex items-center gap-2 px-4 py-3 bg-red-600 text-white font-semibold rounded-xl hover:bg-red-700 transition-all shadow-md">
            <Plus size={20} />
            <span>Nova Despesa</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <SummaryCard label="Saldo Total" value={`R$ ${stats.monthlyBalance.toLocaleString('pt-BR')}`} color="bg-indigo-600" />
        <SummaryCard label="Receitas do Mês" value={`R$ ${stats.received.toLocaleString('pt-BR')}`} color="bg-green-600" trend="+15%" />
        <SummaryCard label="Despesas do Mês" value={`R$ ${stats.expenses.toLocaleString('pt-BR')}`} color="bg-red-600" trend="+5%" />
      </div>

      <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden">
        <div className="p-6 border-b border-slate-100 flex items-center justify-between">
          <h3 className="font-bold text-slate-800">Transações Recentes</h3>
          <div className="flex gap-2">
            <button className="p-2 border border-slate-200 rounded-lg text-slate-500 hover:bg-slate-50"><Filter size={18} /></button>
            <button className="p-2 border border-slate-200 rounded-lg text-slate-500 hover:bg-slate-50"><Download size={18} /></button>
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-slate-50 text-slate-500 text-xs font-semibold uppercase tracking-wider">
              <tr>
                <th className="px-6 py-4">Data</th>
                <th className="px-6 py-4">Descrição</th>
                <th className="px-6 py-4">Categoria</th>
                <th className="px-6 py-4">Valor</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4 text-right">Ação</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredTransactions.map((t) => (
                <tr key={t.id} className="hover:bg-slate-50/50 transition-colors">
                  <td className="px-6 py-4 text-sm text-slate-600">{new Date(t.date).toLocaleDateString('pt-BR')}</td>
                  <td className="px-6 py-4 font-medium text-slate-800">{t.description}</td>
                  <td className="px-6 py-4">
                    <span className="px-2 py-1 bg-slate-100 text-slate-600 rounded text-xs">{t.category}</span>
                  </td>
                  <td className="px-6 py-4">
                    <div className={`flex items-center gap-1 font-bold ${t.type === 'Receita' ? 'text-green-600' : 'text-red-600'}`}>
                      {t.type === 'Receita' ? <ArrowUpRight size={14}/> : <ArrowDownRight size={14}/>}
                      R$ {t.value.toFixed(2)}
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getStatusStyles(t.status)}`}>
                      {t.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    {(t.status === 'Pendente' || t.status === 'Atrasado') && t.studentId && (
                      <button 
                        onClick={() => handleCobrar(t)}
                        className={`flex items-center gap-2 ml-auto text-xs font-bold px-3 py-1.5 rounded-lg transition-colors ${
                          t.status === 'Atrasado' ? 'bg-red-50 text-red-600 hover:bg-red-100' : 'bg-amber-50 text-amber-600 hover:bg-amber-100'
                        }`}
                      >
                        <MessageCircle size={14} />
                        Cobrar
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {selectedStudentForMessage && (
        <MessageModal 
          isOpen={!!selectedStudentForMessage}
          onClose={() => setSelectedStudentForMessage(null)}
          studentName={selectedStudentForMessage.name}
          studentPhone={selectedStudentForMessage.phone}
          studentStatus={selectedStudentForMessage.status}
        />
      )}
    </div>
  );
};

const SummaryCard = ({ label, value, color, trend }: { label: string, value: string, color: string, trend?: string }) => (
  <div className={`${color} p-6 rounded-2xl text-white shadow-lg`}>
    <p className="text-white/70 text-sm font-medium">{label}</p>
    <div className="flex items-center justify-between mt-2">
      <h3 className="text-3xl font-bold">{value}</h3>
      {trend && (
        <span className="px-2 py-1 bg-white/20 rounded-lg text-xs font-bold">{trend}</span>
      )}
    </div>
  </div>
);

export default Financial;
