
import React, { useState } from 'react';
import { 
  User, 
  Shield, 
  MapPin, 
  Bot, 
  Bell, 
  Save, 
  Trash2, 
  Plus, 
  Settings as SettingsIcon,
  ShieldCheck,
  Mail,
  MoreVertical,
  X,
  Lock,
  ChevronRight
} from 'lucide-react';
import { MOCK_UNITS, MOCK_STAFF } from '../constants';
import { StaffMember, UserRole } from '../types';

const Settings: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'profile' | 'units' | 'staff' | 'ai' | 'notifications'>('profile');
  const [staff, setStaff] = useState<StaffMember[]>(MOCK_STAFF);
  const [isUserModalOpen, setIsUserModalOpen] = useState(false);
  const [editingUser, setEditingUser] = useState<StaffMember | null>(null);

  const [aiTone, setAiTone] = useState<'traditional' | 'friendly' | 'energetic'>('friendly');
  const [notifications, setNotifications] = useState({
    payments: true,
    presences: true,
    newStudents: true,
    aiInsights: false
  });

  const handleSaveUser = (userData: Partial<StaffMember>) => {
    if (editingUser) {
      setStaff(staff.map(s => s.id === editingUser.id ? { ...s, ...userData } as StaffMember : s));
    } else {
      const newUser: StaffMember = {
        id: Math.random().toString(36).substr(2, 9),
        name: userData.name || '',
        email: userData.email || '',
        role: userData.role || 'INSTRUCTOR',
        active: true,
        units: userData.units || ['u1'],
        lastLogin: undefined
      };
      setStaff([...staff, newUser]);
    }
    setIsUserModalOpen(false);
    setEditingUser(null);
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'profile':
        return (
          <div className="space-y-4 md:space-y-6 animate-fadeIn">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
              <div className="space-y-2">
                <label className="text-xs md:text-sm font-bold text-slate-700">Nome do Dojo</label>
                <input type="text" defaultValue="Dojo Fênix de Artes Marciais" className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none text-sm" />
              </div>
              <div className="space-y-2">
                <label className="text-xs md:text-sm font-bold text-slate-700">Email de Contato</label>
                <input type="email" defaultValue="contato@dojofenix.com.br" className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none text-sm" />
              </div>
            </div>
            <div className="pt-6 border-t border-slate-100 flex justify-end">
              <button className="px-6 py-3 bg-indigo-600 text-white rounded-xl font-bold hover:bg-indigo-700 transition-all shadow-lg text-sm flex items-center gap-2">
                <Save size={18} /> Salvar Alterações
              </button>
            </div>
          </div>
        );

      case 'staff':
        return (
          <div className="space-y-6 animate-fadeIn">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h3 className="text-lg font-bold text-slate-800">Equipe e Permissões</h3>
                <p className="text-xs text-slate-500">Gerencie quem acessa o Dojo e quais as permissões de cada um.</p>
              </div>
              <button 
                onClick={() => { setEditingUser(null); setIsUserModalOpen(true); }}
                className="flex items-center justify-center gap-2 px-4 py-2 bg-indigo-600 text-white rounded-xl text-sm font-bold hover:bg-indigo-700 transition-all"
              >
                <Plus size={18} /> Adicionar Membro
              </button>
            </div>

            <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-sm">
              <table className="w-full text-left">
                <thead className="bg-slate-50 text-slate-500 text-[10px] font-bold uppercase tracking-widest border-b border-slate-100">
                  <tr>
                    <th className="px-6 py-4">Nome / Email</th>
                    <th className="px-6 py-4">Nível</th>
                    <th className="px-6 py-4">Unidades</th>
                    <th className="px-6 py-4">Status</th>
                    <th className="px-6 py-4 text-right">Ações</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {staff.map(member => (
                    <tr key={member.id} className="hover:bg-slate-50/50 transition-colors group">
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 bg-slate-100 rounded-lg flex items-center justify-center text-slate-400 font-bold text-xs uppercase">
                            {member.name.charAt(0)}
                          </div>
                          <div className="min-w-0">
                            <p className="text-sm font-bold text-slate-800 truncate">{member.name}</p>
                            <p className="text-[10px] text-slate-400 truncate">{member.email}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <span className={`px-2 py-1 rounded-lg text-[10px] font-black uppercase tracking-tighter ${getRoleStyles(member.role)}`}>
                          {member.role}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex -space-x-2">
                          {member.units.map(uId => (
                            <div key={uId} className="w-6 h-6 rounded-full bg-white border border-slate-200 flex items-center justify-center text-[8px] font-black text-slate-500 shadow-sm" title={uId}>
                              {uId.toUpperCase()}
                            </div>
                          ))}
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-2">
                          <div className={`w-1.5 h-1.5 rounded-full ${member.active ? 'bg-green-500' : 'bg-slate-300'}`}></div>
                          <span className="text-xs text-slate-600">{member.active ? 'Ativo' : 'Inativo'}</span>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-right">
                        <button 
                          onClick={() => { setEditingUser(member); setIsUserModalOpen(true); }}
                          className="p-2 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-xl transition-all"
                        >
                          <SettingsIcon size={16} />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        );

      case 'units':
        return (
          <div className="space-y-4 md:space-y-6 animate-fadeIn">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <p className="text-slate-500 text-xs md:text-sm">Gerencie os locais físicos de treinamento.</p>
              <button className="flex items-center justify-center gap-2 px-4 py-2 bg-indigo-50 text-indigo-600 rounded-xl text-xs md:text-sm font-bold hover:bg-indigo-100">
                <Plus size={16} /> Nova Unidade
              </button>
            </div>
            <div className="grid grid-cols-1 gap-3">
              {MOCK_UNITS.map(unit => (
                <div key={unit.id} className="bg-white border border-slate-200 p-4 rounded-2xl flex items-center justify-between group hover:border-indigo-300 transition-all">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 bg-slate-100 rounded-xl flex items-center justify-center text-slate-400 group-hover:bg-indigo-50 group-hover:text-indigo-500">
                      <MapPin size={20} />
                    </div>
                    <div>
                      <h4 className="font-bold text-slate-800 text-sm">{unit.name}</h4>
                      <p className="text-xs text-slate-500">{unit.city}</p>
                    </div>
                  </div>
                  <button className="p-2 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-xl"><Trash2 size={16}/></button>
                </div>
              ))}
            </div>
          </div>
        );
      
      default: return null;
    }
  };

  return (
    <div className="max-w-5xl mx-auto space-y-6 pb-10">
      <div className="flex items-center gap-4 mb-8">
        <div className="p-3 bg-indigo-600 text-white rounded-2xl shadow-lg shadow-indigo-100">
          <SettingsIcon size={24} />
        </div>
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Configurações do Dojo</h1>
          <p className="text-sm text-slate-500">Personalize o sistema e gerencie sua equipe.</p>
        </div>
      </div>

      <div className="flex flex-col lg:flex-row gap-8">
        <div className="lg:w-64 space-y-1 flex lg:flex-col gap-2 overflow-x-auto pb-2 lg:pb-0 scrollbar-hide">
          <TabButton active={activeTab === 'profile'} onClick={() => setActiveTab('profile')} icon={<User size={16}/>} label="Geral" />
          <TabButton active={activeTab === 'staff'} onClick={() => setActiveTab('staff')} icon={<ShieldCheck size={16}/>} label="Equipe" />
          <TabButton active={activeTab === 'units'} onClick={() => setActiveTab('units')} icon={<MapPin size={16}/>} label="Unidades" />
          <TabButton active={activeTab === 'ai'} onClick={() => setActiveTab('ai')} icon={<Bot size={16}/>} label="Sensei AI" />
          <TabButton active={activeTab === 'notifications'} onClick={() => setActiveTab('notifications')} icon={<Bell size={16}/>} label="Avisos" />
        </div>

        <div className="flex-1 bg-white border border-slate-200 rounded-3xl p-6 md:p-8 shadow-sm min-h-[450px]">
          {renderContent()}
        </div>
      </div>

      {/* User Management Modal */}
      {isUserModalOpen && (
        <UserFormModal 
          user={editingUser} 
          onClose={() => setIsUserModalOpen(false)} 
          onSave={handleSaveUser} 
        />
      )}
    </div>
  );
};

const TabButton = ({ active, onClick, icon, label }: any) => (
  <button 
    onClick={onClick}
    className={`flex items-center gap-2 px-4 py-3 rounded-xl font-bold text-sm transition-all shrink-0 ${
      active ? 'bg-indigo-600 text-white shadow-lg' : 'text-slate-600 hover:bg-slate-50'
    }`}
  >
    {icon} <span>{label}</span>
  </button>
);

const UserFormModal = ({ user, onClose, onSave }: any) => {
  const [formData, setFormData] = useState({
    name: user?.name || '',
    email: user?.email || '',
    role: user?.role || 'INSTRUCTOR' as UserRole,
    units: user?.units || ['u1']
  });

  return (
    <div className="fixed inset-0 bg-black/50 z-[100] flex items-center justify-center p-4 backdrop-blur-sm">
      <div className="bg-white w-full max-w-md rounded-3xl shadow-2xl overflow-hidden animate-slideUp">
        <div className="bg-indigo-600 p-6 text-white flex items-center justify-between">
          <div className="flex items-center gap-3">
            <ShieldCheck size={24} />
            <h3 className="font-bold">{user ? 'Editar Membro' : 'Novo Membro'}</h3>
          </div>
          <button onClick={onClose} className="p-1 hover:bg-white/20 rounded-lg"><X size={20}/></button>
        </div>
        <form onSubmit={(e) => { e.preventDefault(); onSave(formData); }} className="p-6 space-y-4">
          <div className="space-y-1">
            <label className="text-xs font-bold text-slate-500 uppercase tracking-wider ml-1">Nome Completo</label>
            <div className="relative">
              <User className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
              <input 
                required type="text" 
                className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none text-sm" 
                value={formData.name}
                onChange={e => setFormData({...formData, name: e.target.value})}
              />
            </div>
          </div>
          <div className="space-y-1">
            <label className="text-xs font-bold text-slate-500 uppercase tracking-wider ml-1">Email Profissional</label>
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
              <input 
                required type="email" 
                className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none text-sm" 
                value={formData.email}
                onChange={e => setFormData({...formData, email: e.target.value})}
              />
            </div>
          </div>
          <div className="space-y-1">
            <label className="text-xs font-bold text-slate-500 uppercase tracking-wider ml-1">Cargo / Nível</label>
            <select 
              className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none text-sm appearance-none"
              value={formData.role}
              onChange={e => setFormData({...formData, role: e.target.value as UserRole})}
            >
              <option value="ADMIN">Sensei Master (Gestor)</option>
              <option value="INSTRUCTOR">Sensei (Instrutor)</option>
              <option value="RECEPTION">Secretaria (Operacional)</option>
            </select>
          </div>
          <div className="pt-4 flex gap-3">
            <button type="button" onClick={onClose} className="flex-1 py-3 border border-slate-200 text-slate-600 font-bold rounded-xl hover:bg-slate-50">Cancelar</button>
            <button type="submit" className="flex-1 py-3 bg-indigo-600 text-white font-bold rounded-xl hover:bg-indigo-700 shadow-lg shadow-indigo-100 flex items-center justify-center gap-2">
              <Save size={18} /> Salvar
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

const getRoleStyles = (role: UserRole) => {
  switch (role) {
    case 'ADMIN': return 'bg-purple-100 text-purple-700 border border-purple-200';
    case 'INSTRUCTOR': return 'bg-indigo-100 text-indigo-700 border border-indigo-200';
    case 'RECEPTION': return 'bg-amber-100 text-amber-700 border border-amber-200';
    default: return 'bg-slate-100 text-slate-700';
  }
};

export default Settings;
