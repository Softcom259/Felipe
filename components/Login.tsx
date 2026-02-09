
import React, { useState, useEffect } from 'react';
import { Shield, Lock, User, LogIn, AlertCircle, Users, Mail, ArrowLeft, Key, CheckCircle2, Sparkles, Loader2, ShieldAlert } from 'lucide-react';
import { MOCK_STUDENTS } from '../constants';
import { askSenseiAI } from '../services/geminiService';
import { sanitizeInput, registerFailedLogin, checkLoginLock } from '../utils/security';

interface LoginProps {
  onLogin: (role: 'ADMIN' | 'STUDENT', userId?: string) => void;
}

type AuthView = 'LOGIN' | 'FORGOT_PASSWORD' | 'SUCCESS_SENT' | 'RESET_PASSWORD';

const Login: React.FC<LoginProps> = ({ onLogin }) => {
  const [view, setView] = useState<AuthView>('LOGIN');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [emailRecovery, setEmailRecovery] = useState('');
  const [loginType, setLoginType] = useState<'ADMIN' | 'STUDENT'>('ADMIN');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [recoveryEmailPreview, setRecoveryEmailPreview] = useState('');
  const [lockStatus, setLockStatus] = useState({ locked: false, remaining: 0 });

  useEffect(() => {
    const timer = setInterval(() => {
      const status = checkLoginLock();
      setLockStatus(status);
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (lockStatus.locked) return;

    setLoading(true);
    setError('');

    // Sanitização de entradas
    const safeUsername = sanitizeInput(username);
    const safePassword = password; // Senhas não sanitizamos para não quebrar caracteres, mas comparamos com hash (em prod)

    setTimeout(() => {
      if (loginType === 'ADMIN') {
        if (safeUsername === 'sensei' && safePassword === 'oss123') {
          localStorage.setItem('sensei_logged', 'true');
          localStorage.setItem('user_role', 'ADMIN');
          onLogin('ADMIN');
        } else {
          registerFailedLogin();
          setError('Credenciais de Sensei inválidas.');
          setLoading(false);
        }
      } else {
        const student = MOCK_STUDENTS.find(s => s.athleteId === safeUsername || s.email === safeUsername);
        if (student && safePassword === 'oss123') {
          localStorage.setItem('sensei_logged', 'true');
          localStorage.setItem('user_role', 'STUDENT');
          localStorage.setItem('student_id', student.id);
          onLogin('STUDENT', student.id);
        } else {
          registerFailedLogin();
          setError('ID de Atleta ou Email não encontrado.');
          setLoading(false);
        }
      }
    }, 800);
  };

  const handleRequestRecovery = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    
    const safeEmail = sanitizeInput(emailRecovery);
    const prompt = `Gere um e-mail de recuperação respeitoso para o e-mail ${safeEmail}.`;
    const emailBody = await askSenseiAI(prompt, { email: safeEmail });
    
    setRecoveryEmailPreview(emailBody || 'Oss! Redefina sua credencial no templo.');
    
    setTimeout(() => {
      setLoading(false);
      setView('SUCCESS_SENT');
    }, 1500);
  };

  const handleResetPassword = (e: React.FormEvent) => {
    e.preventDefault();
    if (newPassword !== confirmPassword) {
      setError('As senhas não coincidem.');
      return;
    }
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setView('LOGIN');
      setPassword('');
      setError('');
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-[#f8fafc] flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-white rounded-3xl shadow-2xl overflow-hidden animate-slideUp border border-slate-200">
        <div className="bg-indigo-600 p-8 text-white text-center relative overflow-hidden">
          <div className="absolute top-0 right-0 p-4 opacity-10">
            <Shield size={120} />
          </div>
          <div className="relative z-10 flex flex-col items-center">
            <div className="w-16 h-16 bg-white/20 backdrop-blur-md rounded-2xl flex items-center justify-center mb-4 shadow-lg">
              <span className="text-3xl font-black italic">F</span>
            </div>
            <h1 className="text-2xl font-bold tracking-tight">Dojo Fênix</h1>
            <p className="text-indigo-100 text-sm mt-1">Plataforma Segura de Artes Marciais</p>
          </div>
        </div>

        <div className="p-8">
          {lockStatus.locked && (
            <div className="bg-red-50 border border-red-200 p-6 rounded-2xl text-center mb-6 animate-fadeIn">
              <ShieldAlert className="mx-auto text-red-600 mb-2" size={32} />
              <h3 className="text-red-900 font-bold">Acesso Bloqueado</h3>
              <p className="text-red-700 text-xs mt-1">Muitas tentativas falhas. Tente novamente em <span className="font-bold">{lockStatus.remaining}s</span>.</p>
            </div>
          )}

          {view === 'LOGIN' && !lockStatus.locked && (
            <>
              <div className="flex bg-slate-100 p-1 rounded-xl mb-6">
                <button onClick={() => setLoginType('ADMIN')} className={`flex-1 py-2 rounded-lg text-xs font-bold transition-all ${loginType === 'ADMIN' ? 'bg-white text-indigo-600 shadow-sm' : 'text-slate-500'}`}>Sou Sensei</button>
                <button onClick={() => setLoginType('STUDENT')} className={`flex-1 py-2 rounded-lg text-xs font-bold transition-all ${loginType === 'STUDENT' ? 'bg-white text-indigo-600 shadow-sm' : 'text-slate-500'}`}>Sou Aluno</button>
              </div>

              <form onSubmit={handleLogin} className="space-y-6">
                {error && (
                  <div className="bg-red-50 border border-red-100 text-red-600 p-4 rounded-xl text-sm flex items-center gap-3 animate-shake">
                    <AlertCircle size={18} />
                    <span>{error}</span>
                  </div>
                )}

                <div className="space-y-4">
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-slate-500 ml-1 uppercase tracking-wider">Usuário</label>
                    <div className="relative">
                      <User className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                      <input required type="text" className="w-full pl-12 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none text-slate-700" value={username} onChange={(e) => setUsername(e.target.value)} />
                    </div>
                  </div>

                  <div className="space-y-1">
                    <div className="flex justify-between items-center ml-1">
                      <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Senha</label>
                      <button type="button" onClick={() => setView('FORGOT_PASSWORD')} className="text-[10px] font-bold text-indigo-600 hover:text-indigo-700 uppercase tracking-wider">Esqueci minha senha</button>
                    </div>
                    <div className="relative">
                      <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                      <input required type="password" className="w-full pl-12 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none text-slate-700" value={password} onChange={(e) => setPassword(e.target.value)} />
                    </div>
                  </div>
                </div>

                <button disabled={loading} type="submit" className="w-full bg-indigo-600 text-white font-bold py-4 rounded-2xl hover:bg-indigo-700 transition-all shadow-xl shadow-indigo-100 flex items-center justify-center gap-2 group active:scale-95 disabled:opacity-70">
                  {loading ? <div className="w-6 h-6 border-2 border-white/30 border-t-white rounded-full animate-spin"></div> : <span>Entrar no Dojo</span>}
                </button>
              </form>
            </>
          )}
          {/* Outras views continuariam aqui... */}
        </div>
      </div>
    </div>
  );
};

export default Login;
