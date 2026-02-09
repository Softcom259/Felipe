
import React, { useState, useEffect } from 'react';
import Sidebar from './components/Sidebar';
import Dashboard from './components/Dashboard';
import Students from './components/Students';
import Financial from './components/Financial';
import Plans from './components/Plans';
import Settings from './components/Settings';
import Reports from './components/Reports';
import AIAssistant from './components/AIAssistant';
import Login from './components/Login';
import StudentPortal from './components/StudentPortal';
import { View, Unit, UserRole } from './types';
import { Menu, Bell, LogOut, ChevronDown, MapPin } from 'lucide-react';
import { MOCK_UNITS } from './constants';

const App: React.FC = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userRole, setUserRole] = useState<UserRole>('ADMIN');
  const [currentUserId, setCurrentUserId] = useState<string | undefined>();
  const [currentView, setCurrentView] = useState<View>(View.DASHBOARD);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  
  const [availableUnits] = useState<Unit[]>(MOCK_UNITS);
  const [currentUnit, setCurrentUnit] = useState<Unit>(MOCK_UNITS[0]);
  const [isUnitSelectorOpen, setIsUnitSelectorOpen] = useState(false);

  // Monitor de Sessão
  useEffect(() => {
    const checkAuth = () => {
      const auth = localStorage.getItem('sensei_logged');
      const role = localStorage.getItem('user_role') as UserRole;
      const studentId = localStorage.getItem('student_id');

      if (auth === 'true') {
        setIsLoggedIn(true);
        if (role) setUserRole(role);
        if (studentId) setCurrentUserId(studentId);
        if (role === 'STUDENT') setCurrentView(View.STUDENT_PORTAL);
      }
    };
    checkAuth();
  }, []);

  const handleLogin = (role: UserRole, userId?: string) => {
    setIsLoggedIn(true);
    setUserRole(role);
    setCurrentUserId(userId);
    setCurrentView(role === 'STUDENT' ? View.STUDENT_PORTAL : View.DASHBOARD);
  };

  const handleLogout = () => {
    // Segurança: Limpa tudo que possa conter dados sensíveis
    localStorage.clear(); 
    sessionStorage.clear();
    setIsLoggedIn(false);
    setUserRole('ADMIN');
    setCurrentUserId(undefined);
  };

  if (!isLoggedIn) {
    return <Login onLogin={handleLogin} />;
  }

  return (
    <div className="min-h-screen bg-[#f8fafc] flex">
      {userRole !== 'STUDENT' && (
        <Sidebar currentView={currentView} setCurrentView={setCurrentView} isOpen={isSidebarOpen} setIsOpen={setIsSidebarOpen} userRole={userRole} />
      )}

      <main className={`flex-1 transition-all duration-300 flex flex-col min-h-screen overflow-x-hidden ${userRole !== 'STUDENT' ? 'lg:ml-64' : ''}`}>
        <header className="sticky top-0 z-30 bg-white/80 backdrop-blur-md border-b border-slate-200 px-4 md:px-6 py-3 md:py-4 flex items-center justify-between">
          <div className="flex items-center gap-4 flex-1 min-w-0">
            {userRole !== 'STUDENT' && (
              <button className="lg:hidden p-2 hover:bg-slate-100 rounded-lg" onClick={() => setIsSidebarOpen(true)}>
                <Menu size={20} className="text-slate-600" />
              </button>
            )}
            
            {userRole === 'STUDENT' ? (
               <div className="flex items-center gap-2">
                  <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center text-white font-bold italic">F</div>
                  <span className="font-bold text-slate-800">Portal do Atleta</span>
               </div>
            ) : (
              <div className="relative min-w-0">
                <button onClick={() => setIsUnitSelectorOpen(!isUnitSelectorOpen)} className="flex items-center gap-2 px-3 py-1.5 bg-indigo-50 border border-indigo-100 rounded-xl text-indigo-700 text-xs font-bold">
                  <MapPin size={14} /> <span>{currentUnit.name}</span> <ChevronDown size={12} />
                </button>
                {isUnitSelectorOpen && (
                  <>
                    <div className="fixed inset-0 z-10" onClick={() => setIsUnitSelectorOpen(false)}></div>
                    <div className="absolute top-full mt-2 left-0 w-64 bg-white border border-slate-200 rounded-2xl shadow-xl z-20 overflow-hidden animate-slideUp">
                      {availableUnits.map(unit => (
                        <button key={unit.id} onClick={() => { setCurrentUnit(unit); setIsUnitSelectorOpen(false); }} className={`w-full px-4 py-3 text-left hover:bg-slate-50 ${currentUnit.id === unit.id ? 'bg-indigo-50' : ''}`}>
                          <p className="text-sm font-bold text-slate-700">{unit.name}</p>
                        </button>
                      ))}
                    </div>
                  </>
                )}
              </div>
            )}
          </div>

          <div className="flex items-center gap-3">
            <button className="relative p-2 text-slate-500 hover:bg-slate-100 rounded-xl">
              <Bell size={18} />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 border-2 border-white rounded-full"></span>
            </button>
            <div className="h-6 w-[1px] bg-slate-200"></div>
            <button onClick={handleLogout} className="p-2 text-slate-400 hover:text-red-600 transition-all" title="Sair do Sistema"><LogOut size={18} /></button>
          </div>
        </header>

        <div className="p-4 md:p-8 max-w-7xl mx-auto w-full flex-1">
          {userRole === 'STUDENT' && currentUserId ? <StudentPortal studentId={currentUserId} /> : (
            currentView === View.DASHBOARD ? <Dashboard unitId={currentUnit.id} /> :
            currentView === View.STUDENTS ? <Students unitId={currentUnit.id} /> :
            currentView === View.FINANCIAL ? <Financial unitId={currentUnit.id} /> :
            currentView === View.PLANS ? <Plans /> :
            currentView === View.SETTINGS ? <Settings /> :
            currentView === View.REPORTS ? <Reports unitId={currentUnit.id} /> : <Dashboard unitId={currentUnit.id} />
          )}
        </div>
      </main>
      {userRole !== 'STUDENT' && <AIAssistant currentUnitId={currentUnit.id} />}
    </div>
  );
};

export default App;
