
import React, { useMemo } from 'react';
import { 
  TrendingUp, 
  TrendingDown, 
  Users, 
  UserMinus, 
  Calendar, 
  ArrowUpRight,
  Plus
} from 'lucide-react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  PieChart, 
  Pie, 
  Cell,
  AreaChart,
  Area
} from 'recharts';
import { getStatsByUnit } from '../constants';

interface DashboardProps {
  unitId: string;
}

const Dashboard: React.FC<DashboardProps> = ({ unitId }) => {
  const stats = useMemo(() => getStatsByUnit(unitId), [unitId]);

  const barData = [
    { name: 'Jan', receita: 4000, despesa: 2400 },
    { name: 'Fev', receita: 3000, despesa: 1398 },
    { name: 'Mar', receita: 2000, despesa: 9800 },
    { name: 'Abr', receita: 2780, despesa: 3908 },
    { name: 'Mai', receita: stats.received, despesa: stats.expenses },
    { name: 'Jun', receita: 2390, despesa: 3800 },
  ];

  const pieData = [
    { name: 'Aluguel', value: unitId === 'u1' ? 1500 : 800 },
    { name: 'Energia', value: unitId === 'u1' ? 300 : 150 },
    { name: 'Marketing', value: 200 },
    { name: 'Equipamentos', value: 500 },
  ];

  const COLORS = ['#4f46e5', '#10b981', '#f59e0b', '#ef4444'];

  return (
    <div className="space-y-4 md:space-y-6 animate-fadeIn" key={unitId}>
      {/* Header Info */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl md:text-2xl font-bold text-slate-900">Visão Geral</h1>
          <p className="text-sm text-slate-500">Dados filtrados para a unidade selecionada.</p>
        </div>
        <div className="flex items-center gap-2 md:gap-3">
          <button className="flex-1 sm:flex-none flex items-center justify-center gap-2 px-3 py-2 bg-white border border-slate-200 rounded-xl text-slate-600 hover:bg-slate-50 transition-colors text-sm font-semibold">
            <Calendar size={16} />
            <span>Maio 2024</span>
          </button>
          <button className="flex-1 sm:flex-none flex items-center justify-center gap-2 px-3 py-2 bg-indigo-600 text-white rounded-xl hover:bg-indigo-700 transition-colors shadow-sm text-sm font-semibold">
            <Plus size={16} />
            <span>Novo</span>
          </button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 xs:grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4">
        <StatCard 
          label="Saldo do Mês" 
          value={`R$ ${stats.monthlyBalance.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}`}
          sub="Receitas - Despesas"
          icon={<TrendingUp className="text-green-600" size={18} />}
          trend="+12%"
          color="bg-green-50"
        />
        <StatCard 
          label="Receitas Pagas" 
          value={`R$ ${stats.received.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}`}
          sub="Mensalidades"
          icon={<TrendingUp className="text-indigo-600" size={18} />}
          trend="+5%"
          color="bg-indigo-50"
        />
        <StatCard 
          label="Despesas" 
          value={`R$ ${stats.expenses.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}`}
          sub="Custos operacionais"
          icon={<TrendingDown className="text-red-600" size={18} />}
          trend="+2%"
          color="bg-red-50"
        />
        <StatCard 
          label="Taxa de Retenção" 
          value={`${stats.retentionRate}%`}
          sub="Alunos ativos/total"
          icon={<Users className="text-amber-600" size={18} />}
          trend="Estável"
          color="bg-amber-50"
        />
      </div>

      {/* Lower Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 md:gap-4">
        <div className="bg-white p-4 md:p-6 rounded-2xl border border-slate-200 flex items-center justify-between shadow-sm">
          <div>
            <p className="text-xs md:text-sm font-medium text-slate-500">Alunos Ativos</p>
            <p className="text-xl md:text-2xl font-bold text-slate-900">{stats.activeStudents}</p>
          </div>
          <div className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-indigo-50 flex items-center justify-center">
            <Users className="text-indigo-500" size={20} />
          </div>
        </div>
        <div className="bg-white p-4 md:p-6 rounded-2xl border border-slate-200 flex items-center justify-between shadow-sm">
          <div>
            <p className="text-xs md:text-sm font-medium text-slate-500">Inadimplentes</p>
            <p className="text-xl md:text-2xl font-bold text-slate-900">0</p>
          </div>
          <div className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-red-50 flex items-center justify-center">
            <TrendingDown className="text-red-500" size={20} />
          </div>
        </div>
        <div className="bg-white p-4 md:p-6 rounded-2xl border border-slate-200 flex items-center justify-between shadow-sm">
          <div>
            <p className="text-xs md:text-sm font-medium text-slate-500">Ausentes (15d)</p>
            <p className="text-xl md:text-2xl font-bold text-slate-900">{stats.absentees}</p>
          </div>
          <div className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-amber-50 flex items-center justify-center">
            <UserMinus className="text-amber-500" size={20} />
          </div>
        </div>
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 md:gap-6">
        <div className="bg-white p-4 md:p-6 rounded-2xl border border-slate-200 shadow-sm">
          <div className="flex items-center justify-between mb-4 md:mb-6">
            <h3 className="font-bold text-sm md:text-base text-slate-800">Evolução Mensal</h3>
            <span className="text-[10px] text-slate-400 uppercase font-black tracking-widest">Últimos 6 meses</span>
          </div>
          <div className="h-64 md:h-80 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={barData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorReceita" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#4f46e5" stopOpacity={0.15}/>
                    <stop offset="95%" stopColor="#4f46e5" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis 
                  dataKey="name" 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{fill: '#94a3b8', fontSize: 11, fontWeight: 500}} 
                />
                <YAxis 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{fill: '#94a3b8', fontSize: 11, fontWeight: 500}} 
                />
                <Tooltip 
                  contentStyle={{ 
                    borderRadius: '16px', 
                    border: 'none', 
                    boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)',
                    fontSize: '12px'
                  }}
                />
                <Area 
                  type="monotone" 
                  dataKey="receita" 
                  stroke="#4f46e5" 
                  fillOpacity={1} 
                  fill="url(#colorReceita)" 
                  strokeWidth={3}
                  animationDuration={1500}
                />
                <Area 
                  type="monotone" 
                  dataKey="despesa" 
                  stroke="#ef4444" 
                  fill="none" 
                  strokeWidth={2} 
                  strokeDasharray="5 5" 
                  animationDuration={1500}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white p-4 md:p-6 rounded-2xl border border-slate-200 shadow-sm">
          <div className="flex items-center justify-between mb-4 md:mb-6">
            <h3 className="font-bold text-sm md:text-base text-slate-800">Despesas por Categoria</h3>
            <span className="text-[10px] text-slate-400 uppercase font-black tracking-widest">Este mês</span>
          </div>
          <div className="flex flex-col sm:flex-row items-center justify-center sm:justify-around h-auto sm:h-80 gap-6 md:gap-8">
            <div className="h-48 md:h-full w-full max-w-[200px] md:max-w-[240px]">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={pieData}
                    cx="50%"
                    cy="50%"
                    innerRadius={55}
                    outerRadius={75}
                    paddingAngle={8}
                    dataKey="value"
                    animationBegin={0}
                    animationDuration={1500}
                  >
                    {pieData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} strokeWidth={0} />
                    ))}
                  </Pie>
                  <Tooltip 
                    contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.1)' }}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-1 gap-4 w-full sm:w-auto">
              {pieData.map((item, index) => (
                <div key={item.name} className="flex items-center gap-3">
                  <div className="w-3 h-3 rounded-full shrink-0" style={{ backgroundColor: COLORS[index % COLORS.length] }}></div>
                  <div className="flex flex-col">
                    <span className="text-xs font-black text-slate-900 truncate uppercase tracking-tighter">{item.name}</span>
                    <span className="text-[10px] text-slate-400 font-bold">R$ {item.value.toFixed(2)}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

interface StatCardProps {
  label: string;
  value: string;
  subText?: string;
  icon: React.ReactNode;
  trend?: string;
  color?: string;
  sub?: string;
}

const StatCard: React.FC<StatCardProps> = ({ label, value, sub, icon, trend, color }) => (
  <div className="bg-white p-4 md:p-6 rounded-2xl border border-slate-200 hover:shadow-lg transition-all group overflow-hidden shadow-sm">
    <div className="flex items-center justify-between mb-3 md:mb-4">
      <div className={`w-8 h-8 md:w-10 md:h-10 rounded-xl ${color || 'bg-slate-50'} flex items-center justify-center shrink-0`}>
        {icon}
      </div>
      <div className="flex items-center gap-1 text-[10px] md:text-xs font-black text-green-600 bg-green-50 px-2 py-0.5 md:py-1 rounded-full shrink-0 uppercase">
        <ArrowUpRight size={12} strokeWidth={3} />
        {trend}
      </div>
    </div>
    <p className="text-xs md:text-sm font-bold text-slate-500 truncate uppercase tracking-wider">{label}</p>
    <div className="flex items-baseline gap-2 mt-1">
      <h3 className="text-lg md:text-2xl font-black text-slate-900 truncate tracking-tight">{value}</h3>
    </div>
    <p className="text-[10px] md:text-xs text-slate-400 font-medium mt-1 truncate">{sub}</p>
  </div>
);

export default Dashboard;
