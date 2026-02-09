
import React, { useState, useMemo } from 'react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  LineChart, 
  Line, 
  PieChart, 
  Pie, 
  Cell,
  Legend,
  AreaChart,
  Area
} from 'recharts';
import { 
  FileText, 
  TrendingUp, 
  Users, 
  DollarSign, 
  Download, 
  Printer, 
  Calendar,
  ChevronRight,
  Award,
  ArrowUpRight,
  ArrowDownRight,
  AlertCircle,
  FileSpreadsheet
} from 'lucide-react';
import { getStatsByUnit, MOCK_STUDENTS, MOCK_TRANSACTIONS, MOCK_UNITS } from '../constants';

interface ReportsProps {
  unitId: string;
}

const Reports: React.FC<ReportsProps> = ({ unitId }) => {
  const [activeTab, setActiveTab] = useState<'overview' | 'financial' | 'students' | 'overdue'>('overview');
  const stats = useMemo(() => getStatsByUnit(unitId), [unitId]);
  const currentUnit = MOCK_UNITS.find(u => u.id === unitId);

  // Dados para o novo relatório de inadimplência
  const overdueTransactions = useMemo(() => {
    return MOCK_TRANSACTIONS
      .filter(t => t.unitId === unitId && t.status === 'Atrasado')
      .map(t => {
        const student = MOCK_STUDENTS.find(s => s.id === t.studentId);
        return {
          ...t,
          studentName: student ? student.name : 'N/A'
        };
      });
  }, [unitId]);

  const totalOverdue = overdueTransactions.reduce((acc, curr) => acc + curr.value, 0);

  const handleExportCSV = () => {
    if (overdueTransactions.length === 0) return;

    const headers = "Aluno,Valor (R$),Vencimento,Status\n";
    const rows = overdueTransactions.map(t => 
      `${t.studentName},${t.value.toFixed(2)},${new Date(t.date).toLocaleDateString('pt-BR')},${t.status}`
    ).join("\n");
    
    const csvContent = "data:text/csv;charset=utf-8," + headers + rows;
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `inadimplencia_${currentUnit?.name.replace(/\s+/g, '_').toLowerCase()}_${new Date().toISOString().split('T')[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // Dados Mockados para os gráficos
  const growthData = [
    { month: 'Jan', total: 45, novos: 5 },
    { month: 'Fev', total: 48, novos: 3 },
    { month: 'Mar', total: 52, novos: 6 },
    { month: 'Abr', total: 58, novos: 8 },
    { month: 'Mai', total: 64, novos: 6 },
  ];

  const financialTrend = [
    { month: 'Jan', receita: 4200, despesa: 2800 },
    { month: 'Fev', receita: 4500, despesa: 2900 },
    { month: 'Mar', receita: 4800, despesa: 3100 },
    { month: 'Abr', receita: 5200, despesa: 3000 },
    { month: 'Mai', receita: stats.received, despesa: stats.expenses },
  ];

  const beltDistribution = [
    { name: 'Branca', value: 12, color: '#f8fafc' },
    { name: 'Amarela', value: 8, color: '#facc15' },
    { name: 'Laranja', value: 5, color: '#f97316' },
    { name: 'Verde', value: 4, color: '#22c55e' },
    { name: 'Azul', value: 6, color: '#2563eb' },
    { name: 'Marrom', value: 2, color: '#78350f' },
    { name: 'Preta', value: 1, color: '#0f172a' },
  ];

  const renderKPIs = () => (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
      <KPICard 
        label="Ticket Médio" 
        value="R$ 145,00" 
        trend="+2.4%" 
        isPositive={true} 
        icon={<DollarSign size={20} />} 
      />
      <KPICard 
        label="Taxa de Churn" 
        value="3.2%" 
        trend="-1.1%" 
        isPositive={true} 
        icon={<Users size={20} />} 
      />
      <KPICard 
        label="Presença Média" 
        value="78%" 
        trend="+5%" 
        isPositive={true} 
        icon={<Calendar size={20} />} 
      />
      <KPICard 
        label="Novas Matrículas" 
        value="12" 
        trend="+4" 
        isPositive={true} 
        icon={<TrendingUp size={20} />} 
      />
    </div>
  );

  return (
    <div className="space-y-6 animate-fadeIn">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Centro de Inteligência</h1>
          <p className="text-slate-500 text-sm">Análise estratégica de dados do seu Dojo.</p>
        </div>
        <div className="flex gap-2">
          <button className="flex items-center gap-2 px-4 py-2 bg-white border border-slate-200 rounded-xl text-slate-600 font-bold hover:bg-slate-50 transition-all text-sm">
            <Printer size={16} />
            <span className="hidden sm:inline">Imprimir</span>
          </button>
          <button className="flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white rounded-xl font-bold hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-100 text-sm">
            <Download size={16} />
            <span>Exportar Tudo</span>
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-slate-200 gap-8 overflow-x-auto scrollbar-hide">
        <TabButton active={activeTab === 'overview'} onClick={() => setActiveTab('overview')} label="Visão Geral" />
        <TabButton active={activeTab === 'financial'} onClick={() => setActiveTab('financial')} label="Performance Financeira" />
        <TabButton active={activeTab === 'students'} onClick={() => setActiveTab('students')} label="Métricas de Atletas" />
        <TabButton active={activeTab === 'overdue'} onClick={() => setActiveTab('overdue')} label="Inadimplência" />
      </div>

      {activeTab !== 'overdue' && renderKPIs()}

      <div className={`grid grid-cols-1 ${activeTab === 'overdue' ? 'lg:grid-cols-1' : 'lg:grid-cols-2'} gap-6`}>
        {activeTab === 'overview' && (
          <>
            <ChartCard title="Crescimento da Base de Alunos" subtitle="Evolução total de ativos por mês">
              <ResponsiveContainer width="100%" height={300}>
                <AreaChart data={growthData}>
                  <defs>
                    <linearGradient id="colorTotal" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#6366f1" stopOpacity={0.1}/>
                      <stop offset="95%" stopColor="#6366f1" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                  <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} />
                  <YAxis axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} />
                  <Tooltip contentStyle={{borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)'}} />
                  <Area type="monotone" dataKey="total" stroke="#6366f1" strokeWidth={3} fillOpacity={1} fill="url(#colorTotal)" />
                </AreaChart>
              </ResponsiveContainer>
            </ChartCard>

            <ChartCard title="Distribuição de Graduações" subtitle="Total de alunos por faixa">
              <div className="flex flex-col sm:flex-row items-center justify-between h-[300px]">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={beltDistribution}
                      cx="50%"
                      cy="50%"
                      innerRadius={60}
                      outerRadius={80}
                      paddingAngle={5}
                      dataKey="value"
                    >
                      {beltDistribution.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} stroke="#e2e8f0" />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
                <div className="grid grid-cols-2 gap-x-8 gap-y-2 pr-4 min-w-[150px]">
                  {beltDistribution.map((belt) => (
                    <div key={belt.name} className="flex items-center gap-2">
                      <div className="w-3 h-3 rounded-full border border-slate-200" style={{backgroundColor: belt.color}}></div>
                      <span className="text-xs font-bold text-slate-600">{belt.name}: {belt.value}</span>
                    </div>
                  ))}
                </div>
              </div>
            </ChartCard>
          </>
        )}

        {activeTab === 'financial' && (
          <>
            <ChartCard title="Lucratividade Mensal" subtitle="Receitas vs Despesas">
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={financialTrend}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                  <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} />
                  <YAxis axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} />
                  <Tooltip cursor={{fill: '#f8fafc'}} contentStyle={{borderRadius: '16px', border: 'none'}} />
                  <Legend iconType="circle" wrapperStyle={{paddingTop: '20px'}} />
                  <Bar dataKey="receita" fill="#4f46e5" radius={[4, 4, 0, 0]} barSize={20} />
                  <Bar dataKey="despesa" fill="#ef4444" radius={[4, 4, 0, 0]} barSize={20} />
                </BarChart>
              </ResponsiveContainer>
            </ChartCard>

            <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm flex flex-col justify-between">
              <div>
                <h3 className="font-bold text-slate-800">Projeção Próximo Mês</h3>
                <p className="text-xs text-slate-400 mt-1">Estimativa baseada em contratos ativos</p>
              </div>
              <div className="py-8">
                 <div className="flex items-end gap-2">
                   <span className="text-4xl font-black text-slate-900">R$ 8.420,00</span>
                   <span className="text-green-500 font-bold text-sm mb-1 flex items-center gap-1">
                     <ArrowUpRight size={14} /> +12%
                   </span>
                 </div>
                 <p className="text-sm text-slate-500 mt-2">Expectativa de faturamento bruto para Junho/2024</p>
              </div>
              <div className="space-y-3">
                <ProgressRow label="Assinaturas Recorrentes" value={85} color="bg-indigo-600" />
                <ProgressRow label="Novas Matrículas" value={15} color="bg-green-500" />
              </div>
            </div>
          </>
        )}

        {activeTab === 'students' && (
          <>
            <ChartCard title="Taxa de Frequência" subtitle="Presença média dos alunos por mês">
               <ResponsiveContainer width="100%" height={300}>
                <LineChart data={growthData}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                  <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} />
                  <YAxis axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} />
                  <Tooltip contentStyle={{borderRadius: '16px', border: 'none'}} />
                  <Line type="monotone" dataKey="novos" stroke="#10b981" strokeWidth={4} dot={{r: 6, fill: '#10b981', strokeWidth: 2, stroke: '#fff'}} />
                </LineChart>
              </ResponsiveContainer>
            </ChartCard>

            <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm">
               <h3 className="font-bold text-slate-800 mb-6">Ranking de Assiduidade</h3>
               <div className="space-y-4">
                 {[1, 2, 3, 4].map((i) => (
                   <div key={i} className="flex items-center justify-between p-3 bg-slate-50 rounded-2xl">
                     <div className="flex items-center gap-3">
                       <div className="w-8 h-8 rounded-full bg-indigo-100 text-indigo-600 flex items-center justify-center font-bold text-xs">{i}º</div>
                       <span className="text-sm font-bold text-slate-700">Aluno Exemplo {i}</span>
                     </div>
                     <span className="text-xs font-black text-indigo-600">100% Presença</span>
                   </div>
                 ))}
               </div>
            </div>
          </>
        )}

        {activeTab === 'overdue' && (
          <div className="animate-fadeIn">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-6 gap-4">
              <div className="bg-red-50 border border-red-100 p-4 rounded-2xl flex items-center gap-4">
                <div className="w-12 h-12 bg-red-100 text-red-600 rounded-xl flex items-center justify-center">
                  <AlertCircle size={24} />
                </div>
                <div>
                  <p className="text-xs font-bold text-red-500 uppercase tracking-wider">Total em Aberto</p>
                  <p className="text-2xl font-black text-red-700">R$ {totalOverdue.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</p>
                </div>
              </div>
              <button 
                onClick={handleExportCSV}
                className="flex items-center justify-center gap-2 px-6 py-3 bg-indigo-600 text-white rounded-2xl font-bold hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-100 active:scale-95"
              >
                <FileSpreadsheet size={20} />
                <span>Exportar CSV de Atrasos</span>
              </button>
            </div>

            <div className="bg-white border border-slate-200 rounded-3xl overflow-hidden shadow-sm">
              <table className="w-full text-left">
                <thead className="bg-slate-50 text-slate-500 text-[10px] font-bold uppercase tracking-widest">
                  <tr>
                    <th className="px-6 py-4">Aluno</th>
                    <th className="px-6 py-4">Valor Pendente</th>
                    <th className="px-6 py-4">Vencimento</th>
                    <th className="px-6 py-4">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {overdueTransactions.length > 0 ? (
                    overdueTransactions.map((t) => (
                      <tr key={t.id} className="hover:bg-slate-50/50 transition-colors">
                        <td className="px-6 py-4">
                          <p className="text-sm font-bold text-slate-800">{t.studentName}</p>
                          <p className="text-[10px] text-slate-400">ID: {t.studentId}</p>
                        </td>
                        <td className="px-6 py-4 text-sm font-black text-slate-900">R$ {t.value.toFixed(2)}</td>
                        <td className="px-6 py-4 text-sm text-slate-500">{new Date(t.date).toLocaleDateString('pt-BR')}</td>
                        <td className="px-6 py-4">
                          <span className="px-3 py-1 bg-red-100 text-red-700 rounded-full text-[10px] font-black uppercase tracking-tighter">
                            Atrasado
                          </span>
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan={4} className="px-6 py-10 text-center text-slate-500">
                        Nenhum pagamento em atraso nesta unidade.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

const TabButton = ({ active, onClick, label }: { active: boolean, onClick: () => void, label: string }) => (
  <button 
    onClick={onClick}
    className={`pb-4 px-2 text-sm font-bold transition-all border-b-2 whitespace-nowrap ${
      active 
        ? 'border-indigo-600 text-indigo-600' 
        : 'border-transparent text-slate-400 hover:text-slate-600'
    }`}
  >
    {label}
  </button>
);

const KPICard = ({ label, value, trend, isPositive, icon }: any) => (
  <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
    <div className="flex items-center justify-between mb-4">
      <div className="w-10 h-10 bg-indigo-50 text-indigo-600 rounded-xl flex items-center justify-center">
        {icon}
      </div>
      <span className={`text-xs font-bold px-2 py-1 rounded-full ${isPositive ? 'bg-green-50 text-green-600' : 'bg-red-50 text-red-600'}`}>
        {trend}
      </span>
    </div>
    <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">{label}</p>
    <p className="text-2xl font-black text-slate-900 mt-1">{value}</p>
  </div>
);

const ChartCard = ({ title, subtitle, children }: any) => (
  <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
    <div className="mb-6">
      <h3 className="font-bold text-slate-800">{title}</h3>
      <p className="text-xs text-slate-400 mt-1">{subtitle}</p>
    </div>
    {children}
  </div>
);

const ProgressRow = ({ label, value, color }: any) => (
  <div className="space-y-1.5">
    <div className="flex justify-between text-[10px] font-black uppercase text-slate-400">
      <span>{label}</span>
      <span>{value}%</span>
    </div>
    <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
      <div className={`h-full ${color} rounded-full`} style={{width: `${value}%`}}></div>
    </div>
  </div>
);

export default Reports;
