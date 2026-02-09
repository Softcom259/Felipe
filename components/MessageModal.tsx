
import React, { useState, useEffect } from 'react';
import { X, Send, MessageCircle, Sparkles, Loader2 } from 'lucide-react';
import { generateReminderText } from '../services/geminiService';

interface MessageModalProps {
  isOpen: boolean;
  onClose: () => void;
  studentName: string;
  studentPhone: string;
  studentStatus: string;
}

const MessageModal: React.FC<MessageModalProps> = ({ isOpen, onClose, studentName, studentPhone, studentStatus }) => {
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (isOpen) {
      handleGenerate();
    }
  }, [isOpen]);

  const handleGenerate = async () => {
    setLoading(true);
    const text = await generateReminderText(studentName, studentStatus);
    setMessage(text || '');
    setLoading(false);
  };

  const handleSend = () => {
    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/${studentPhone}?text=${encodedMessage}`;
    window.open(whatsappUrl, '_blank');
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 z-[100] flex items-center justify-center p-4">
      <div className="bg-white w-full max-w-lg rounded-2xl shadow-2xl overflow-hidden animate-slideUp">
        <div className="bg-indigo-600 p-4 text-white flex items-center justify-between">
          <div className="flex items-center gap-2">
            <MessageCircle size={20} />
            <span className="font-bold">Notificar Aluno</span>
          </div>
          <button onClick={onClose} className="p-1 hover:bg-white/20 rounded-lg">
            <X size={20} />
          </button>
        </div>

        <div className="p-6 space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-slate-500">Destinatário</p>
              <p className="font-bold text-slate-800">{studentName}</p>
            </div>
            <div className="text-right">
              <p className="text-sm text-slate-500">Telefone</p>
              <p className="font-medium text-slate-700">{studentPhone}</p>
            </div>
          </div>

          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <label className="text-sm font-semibold text-slate-700 flex items-center gap-2">
                Conteúdo da Mensagem
                <span className="text-[10px] bg-indigo-50 text-indigo-600 px-2 py-0.5 rounded-full flex items-center gap-1">
                  <Sparkles size={10} /> IA Sensei
                </span>
              </label>
              <button 
                onClick={handleGenerate}
                disabled={loading}
                className="text-xs text-indigo-600 hover:underline flex items-center gap-1"
              >
                {loading ? <Loader2 size={12} className="animate-spin" /> : <Sparkles size={12} />}
                Regerar texto
              </button>
            </div>
            <textarea
              className="w-full h-40 p-4 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none text-sm text-slate-700"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Escrevendo mensagem..."
            />
          </div>

          <div className="flex gap-3 pt-2">
            <button 
              onClick={onClose}
              className="flex-1 px-4 py-3 border border-slate-200 text-slate-600 font-semibold rounded-xl hover:bg-slate-50 transition-all"
            >
              Cancelar
            </button>
            <button 
              onClick={handleSend}
              className="flex-[2] px-4 py-3 bg-[#25D366] text-white font-bold rounded-xl hover:bg-[#128C7E] transition-all flex items-center justify-center gap-2 shadow-lg shadow-green-100"
            >
              <MessageCircle size={20} />
              Enviar via WhatsApp
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MessageModal;
