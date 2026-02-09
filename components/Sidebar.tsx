
import React from 'react';
import { 
  Home, 
  Users, 
  DollarSign, 
  Settings as SettingsIcon, 
  BookOpen, 
  BarChart2, 
  X
} from 'lucide-react';
import { View, UserRole } from '../types';

interface SidebarProps {
  currentView: View;
  setCurrentView: (view: View) => void;
  isOpen: boolean;
  setIsOpen: (isOpen: boolean) => void;
  userRole: UserRole;
}

const Sidebar: React.FC<SidebarProps> = ({ currentView, setCurrentView, isOpen, setIsOpen, userRole }) => {
  const menuItems = [
    { id: View.DASHBOARD, label: 'Dashboard', icon: Home, roles: ['ADMIN', 'INSTRUCTOR', 'RECEPTION'] },
    { id: View.STUDENTS, label: 'Alunos', icon: Users, roles: ['ADMIN', 'INSTRUCTOR', 'RECEPTION'] },
    { id: View.FINANCIAL, label: 'Financeiro', icon: DollarSign, roles: ['ADMIN', 'RECEPTION'] },
    { id: View.PLANS, label: 'Planos', icon: BookOpen, roles: ['ADMIN', 'RECEPTION'] },
    { id: View.REPORTS, label: 'Relatórios', icon: BarChart2, roles: ['ADMIN'] },
  ];

  const filteredMenu = menuItems.filter(item => item.roles.includes(userRole));

  return (
    <>
      {isOpen && (
        <div className="fixed inset-0 bg-black/50 z-40 lg:hidden" onClick={() => setIsOpen(false)} />
      )}

      <aside className={`fixed top-0 left-0 h-full bg-white border-r border-slate-200 w-64 transform transition-transform duration-300 ease-in-out z-50 lg:translate-x-0 ${isOpen ? 'translate-x-0' : '-translate-x-full'}`}>
        <div className="flex items-center justify-between p-6 border-b border-slate-100">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold">F</span>
            </div>
            <span className="text-xl font-bold text-slate-800">Dojo Fênix</span>
          </div>
          <button className="lg:hidden" onClick={() => setIsOpen(false)}>
            <X size={20} className="text-slate-500" />
          </button>
        </div>

        <nav className="p-4 space-y-2">
          <p className="px-4 text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">Menu do {userRole}</p>
          {filteredMenu.map((item) => (
            <button
              key={item.id}
              onClick={() => {
                setCurrentView(item.id);
                setIsOpen(false);
              }}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
                currentView === item.id 
                  ? 'bg-indigo-50 text-indigo-700 font-semibold shadow-sm' 
                  : 'text-slate-600 hover:bg-slate-50'
              }`}
            >
              <item.icon size={20} />
              <span>{item.label}</span>
            </button>
          ))}

          <div className="pt-8">
            <p className="px-4 text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">Sistema</p>
            <button 
              onClick={() => {
                setCurrentView(View.SETTINGS);
                setIsOpen(false);
              }}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
                currentView === View.SETTINGS 
                  ? 'bg-indigo-50 text-indigo-700 font-semibold' 
                  : 'text-slate-600 hover:bg-slate-50'
              }`}
            >
              <SettingsIcon size={20} />
              <span>Configurações</span>
            </button>
          </div>
        </nav>

        <div className="absolute bottom-0 w-full p-4 border-t border-slate-100">
          <div className="flex items-center gap-3 p-2">
            <img src="https://picsum.photos/40/40" className="w-10 h-10 rounded-full border border-slate-200" alt="Avatar" />
            <div className="overflow-hidden">
              <p className="text-sm font-bold text-slate-800 truncate">Usuário Logado</p>
              <p className="text-[10px] text-indigo-600 font-black uppercase tracking-tighter">{userRole}</p>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
