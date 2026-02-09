
import React, { useState } from 'react';
import { 
  Award, 
  Calendar, 
  DollarSign, 
  Shield, 
  Clock, 
  CheckCircle2,
  AlertCircle,
  TrendingUp,
  MapPin,
  Loader2,
  Navigation,
  History,
  Activity
} from 'lucide-react';
import { Student, Unit } from '../types';
import { MOCK_STUDENTS, MOCK_TRANSACTIONS, MOCK_UNITS } from '../constants';

// Fixed: Defined AttendanceItem with React.FC to correctly handle the 'key' prop and avoid type errors
const AttendanceItem: React.FC<{ date: string; status: 'Presente' | 'Falta' }> = ({ date, status }) => (
  <div className="flex items-center justify-between p-3 bg-slate-50 rounded-2xl hover:bg-slate-100 transition-colors">
    <div className="flex items-center gap-3">
      <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${status === 'Presente' ? 'bg-green-100 text-green-600' : 'bg-red-100 text-red-600'}`}>
        <Activity size={16} />
      </div>
      <span className="text-xs font-bold text-slate-700">{date}</span>
    </div>
    <span className={`text-[10px] font-black uppercase px-2 py-0.5 rounded-full ${status === 'Presente' ? 'bg-green-500/10 text-green-600' : 'bg-red-500/10 text-red-600'}`}>
      {status}
    </span>
  </div>
);

// Helper function moved to module scope for better organization
const getBeltStyles = (belt: string) => {
  switch (belt) {
    case 'Branca': return 'bg-white border-slate-300';
    case 'Amarela': return 'bg-yellow-400 border-yellow-500';
    case 'Laranja': return 'bg-orange-500 border-orange-600';
    case 'Verde': return 'bg-green-500 border-green-600';
    case 'Azul': return 'bg-blue-600 border-blue-700';
    case 'Roxa': return 'bg-purple-600 border-purple-700';
    case 'Marrom': return 'bg-amber-800 border-amber-900';
    case 'Preta': return 'bg-slate-900 border-slate-950';
    default: return 'bg-slate-100 border-slate-200';
  }
};

interface StudentPortalProps {
  studentId: string;
}

const StudentPortal: React.FC<StudentPortalProps> = ({ studentId }) => {
  const student = MOCK_STUDENTS.find(s => s.id === studentId) as Student;
  const transactions = MOCK_TRANSACTIONS.filter(t => t.studentId === studentId);
  const unit = MOCK_UNITS.find(u => u.id === student.unitId) as Unit;

  const [checkInStatus, setCheckInStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  // Mock de Histórico de Treinos para o aluno
  const trainingHistory = [
    { id: 'h1', date: '20/05/2024', status: 'Presente' as const },
    { id: 'h2', date: '18/05/2024', status: 'Presente' as const },
    { id: 'h3', date: '15/05/2024', status: 'Presente' as const },
    { id: 'h4', date: '13/05/2024', status: 'Falta' as const },
    { id: 'h5', date: '11/05/2024', status: 'Presente' as const },
    { id: 'h6', date: '08/05/2024', status: 'Presente' as const },
  ];

  // Função para calcular distância entre dois pontos (Haversine) em metros
  const calculateDistance = (lat1: number, lon1: number, lat2: number, lon2: number) => {
    const R = 6371e3; // Raio da Terra em metros
    const φ1 = lat1 * Math.PI / 180;
    const φ2 = lat2 * Math.PI / 180;
    const Δφ = (lat2 - lat1) * Math.PI / 180;
    const Δλ = (lon2 - lon1) * Math.PI / 180;

    const a = Math.sin(Δφ / 2) * Math.sin(Δφ / 2) +
              Math.cos(φ1) * Math.cos(φ2) *
              Math.sin(Δλ / 2) * Math.sin(Δλ / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));

    return R * c; 
  };

  const handleConfirmAttendance = () => {
    setCheckInStatus('loading');
    setErrorMessage('');

    if (!navigator.geolocation) {
      setCheckInStatus('error');
      setErrorMessage('Geolocalização não suportada pelo seu navegador.');
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        const { latitude, longitude } = position.coords;
        const distance = calculateDistance(latitude, longitude, unit.lat, unit.lng);

        // Raio de tolerância: 200 metros
        const RADIUS_METERS = 200;

        if (distance <= RADIUS_METERS) {
          setTimeout(() => {
            setCheckInStatus('success');
            // Aqui enviaria para o backend a atualização da lastPresence
          }, 1500);
        } else {
          setCheckInStatus('error');
          setErrorMessage(`Você está a ${(distance / 1000).toFixed(1)}km do Dojo. A presença só pode ser marcada na unidade.`);
        }
      },
      (error) => {
        setCheckInStatus('error');
        setErrorMessage('Não foi possível obter sua localização. Permita o acesso ao GPS.');
      },
      { enableHighAccuracy: true, timeout: 10000 }
    );
  };

  const attendanceRate = student.status === 'Ativo' ? 85 : 40;

  return (
    <div className="max-w-4xl mx-auto space-y-6 pb-20 animate-fadeIn">
      {/* Header Profile */}
      <div className="bg-white rounded-3xl p-6 md:p-8 border border-slate-200 shadow-sm flex flex-col md:flex-row items-center gap-6">
        <div className="relative">
          <div className="w-24 h-24 md:w-32 md:h-32 rounded-3xl bg-slate-100 overflow-hidden border-4 border-white shadow-lg">
            <img src={`https://picsum.photos/seed/${student.id}/200`} alt={student.name} className="w-full h-full object-cover" />
          </div>
          <div className="absolute -bottom-2 -right-2 bg-indigo-600 text-white p-2 rounded-xl border-2 border-white">
            <Shield size={20} />
          </div>
        </div>
        <div className="text-center md:text-left flex-1">
          <h1 className="text-2xl md:text-3xl font-bold text-slate-900">{student.name}</h1>
          <p className="text-slate-500 font-medium flex items-center justify-center md:justify-start gap-2 mt-1">
            <MapPin size={16} /> {unit?.name}
          </p>
          <div className="flex flex-wrap items-center justify-center md:justify-start gap-2 mt-4">
            <span className="bg-indigo-50 text-indigo-700 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
              ID: {student.athleteId}
            </span>
            <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider ${student.status === 'Ativo' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
              Status: {student.status}
            </span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Belt Card */}
        <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm">
          <div className="flex items-center justify-between mb-6">
            <h3 className="font-bold text-slate-800 flex items-center gap-2">
              <Award size={20} className="text-indigo-600" />
              Graduação Atual
            </h3>
            <span className="text-[10px] text-slate-400 font-bold uppercase">Modalidade: {student.modality}</span>
          </div>
          
          <div className="flex items-center gap-4 p-4 bg-slate-50 rounded-2xl mb-4">
             <div className={`w-16 h-10 rounded-lg border shadow-sm ${getBeltStyles(student.belt)}`}></div>
             <div>
               <p className="text-sm font-bold text-slate-800">Faixa {student.belt}</p>
               <p className="text-xs text-slate-500">Graduado em 12/05/2023</p>
             </div>
          </div>

          <div className="space-y-2">
            <div className="flex justify-between items-end">
              <span className="text-xs font-bold text-slate-500">Progresso</span>
              <span className="text-xs font-black text-indigo-600">65%</span>
            </div>
            <div className="h-3 bg-slate-100 rounded-full overflow-hidden">
              <div className="h-full bg-indigo-600 rounded-full w-[65%] shadow-inner"></div>
            </div>
          </div>
        </div>

        {/* Attendance Card */}
        <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm">
           <div className="flex items-center justify-between mb-6">
            <h3 className="font-bold text-slate-800 flex items-center gap-2">
              <Calendar size={20} className="text-indigo-600" />
              Frequência do Mês
            </h3>
            <TrendingUp size={18} className="text-green-500" />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="bg-indigo-50 p-4 rounded-2xl text-center">
              <p className="text-[10px] font-bold text-indigo-400 uppercase">Treinos</p>
              <p className="text-2xl font-black text-indigo-700">14</p>
            </div>
            <div className="bg-slate-50 p-4 rounded-2xl text-center">
              <p className="text-[10px] font-bold text-slate-400 uppercase">Assiduidade</p>
              <p className="text-2xl font-black text-slate-700">{attendanceRate}%</p>
            </div>
          </div>
        </div>

        {/* Training History Card */}
        <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm">
           <div className="flex items-center justify-between mb-6">
            <h3 className="font-bold text-slate-800 flex items-center gap-2">
              <History size={20} className="text-indigo-600" />
              Histórico de Treinos
            </h3>
            <Activity size={18} className="text-slate-400" />
          </div>

          <div className="space-y-2 max-h-[220px] overflow-y-auto pr-2 custom-scrollbar">
            {trainingHistory.map((item) => (
              <AttendanceItem key={item.id} date={item.date} status={item.status} />
            ))}
          </div>
        </div>

        {/* Financial Card */}
        <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm">
           <div className="flex items-center justify-between mb-6">
            <h3 className="font-bold text-slate-800 flex items-center gap-2">
              <DollarSign size={20} className="text-indigo-600" />
              Minhas Mensalidades
            </h3>
          </div>

          <div className="space-y-3 max-h-[220px] overflow-y-auto pr-2 custom-scrollbar">
            {transactions.map(t => (
              <div key={t.id} className="flex items-center justify-between p-3 bg-slate-50 rounded-2xl border border-transparent hover:border-slate-200 transition-all">
                <div className="flex items-center gap-3">
                  <div className={`p-1.5 rounded-lg ${t.status === 'Pago' ? 'bg-green-100 text-green-600' : 'bg-red-100 text-red-600'}`}>
                    {t.status === 'Pago' ? <CheckCircle2 size={16} /> : <AlertCircle size={16} />}
                  </div>
                  <div>
                    <p className="text-xs font-bold text-slate-800 truncate max-w-[120px]">{t.description}</p>
                    <p className="text-[10px] text-slate-500">{new Date(t.date).toLocaleDateString('pt-BR')}</p>
                  </div>
                </div>
                <div className="text-right">
                    <p className="text-xs font-black text-slate-900">R$ {t.value.toFixed(2)}</p>
                    <p className={`text-[9px] font-bold uppercase ${t.status === 'Pago' ? 'text-green-600' : 'text-red-600'}`}>
                      {t.status}
                    </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Presence Routine with Geolocation Check */}
        <div className="bg-indigo-600 rounded-3xl p-6 text-white col-span-1 md:col-span-2 flex flex-col md:flex-row items-center justify-between gap-6 overflow-hidden relative">
          <div className="absolute top-0 right-0 p-4 opacity-10 rotate-12">
             <Shield size={120} />
          </div>
          
          <div className="relative z-10 flex-1">
            <h4 className="text-xl font-bold mb-1">Check-in de Treino</h4>
            <p className="text-indigo-100 text-sm flex items-center gap-2">
              <Navigation size={14} /> Localização obrigatória
            </p>
            
            {checkInStatus === 'error' && (
              <div className="mt-4 bg-red-500/20 border border-red-400/30 p-3 rounded-xl flex items-start gap-3 animate-shake">
                <AlertCircle size={18} className="shrink-0 text-red-200" />
                <p className="text-xs text-red-100 leading-relaxed font-medium">{errorMessage}</p>
              </div>
            )}
            
            {checkInStatus === 'success' && (
              <div className="mt-4 bg-green-500/20 border border-green-400/30 p-3 rounded-xl flex items-center gap-3 animate-fadeIn">
                <CheckCircle2 size={18} className="shrink-0 text-green-200" />
                <p className="text-xs text-green-100 font-bold uppercase tracking-wider">Presença Confirmada! Oss.</p>
              </div>
            )}
          </div>

          <div className="relative z-10 w-full md:w-auto">
            <button 
              onClick={handleConfirmAttendance}
              disabled={checkInStatus === 'loading' || checkInStatus === 'success'}
              className={`w-full md:w-auto px-8 py-4 rounded-2xl font-bold transition-all shadow-xl active:scale-95 flex items-center justify-center gap-3 ${
                checkInStatus === 'success' 
                  ? 'bg-green-500 text-white cursor-default shadow-green-900/20' 
                  : 'bg-white text-indigo-600 hover:bg-indigo-50 shadow-indigo-900/20'
              } disabled:opacity-80`}
            >
              {checkInStatus === 'loading' ? (
                <>
                  <Loader2 size={20} className="animate-spin" />
                  <span>Verificando Localização...</span>
                </>
              ) : checkInStatus === 'success' ? (
                <>
                  <CheckCircle2 size={20} />
                  <span>Presença Confirmada</span>
                </>
              ) : (
                <>
                  <Navigation size={20} />
                  <span>Confirmar Presença</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>
      
      <style>{`
        @keyframes shake {
          0%, 100% { transform: translateX(0); }
          25% { transform: translateX(-4px); }
          75% { transform: translateX(4px); }
        }
        .animate-shake {
          animation: shake 0.2s ease-in-out 0s 2;
        }
        .custom-scrollbar::-webkit-scrollbar {
          width: 4px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: #f1f5f9;
          border-radius: 10px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: #cbd5e1;
          border-radius: 10px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: #94a3b8;
        }
      `}</style>
    </div>
  );
};

export default StudentPortal;
