
import React, { useState, useRef, useEffect } from 'react';
import { MessageCircle, X, Send, Bot, User, Sparkles } from 'lucide-react';
import { askSenseiAI } from '../services/geminiService';
import { getStatsByUnit, MOCK_STUDENTS, MOCK_TRANSACTIONS } from '../constants';

interface AIAssistantProps {
  currentUnitId: string;
}

const AIAssistant: React.FC<AIAssistantProps> = ({ currentUnitId }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<{ role: 'ai' | 'user', text: string }[]>([
    { role: 'ai', text: 'Oss! Sou o Sensei AI. Como posso ajudar com a gestão desta unidade hoje?' }
  ]);
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMsg = input;
    setInput('');
    setMessages(prev => [...prev, { role: 'user', text: userMsg }]);
    setIsLoading(true);

    const context = {
      unitId: currentUnitId,
      stats: getStatsByUnit(currentUnitId),
      recentStudents: MOCK_STUDENTS.filter(s => s.unitId === currentUnitId).slice(0, 3),
      finances: MOCK_TRANSACTIONS.filter(t => t.unitId === currentUnitId).slice(0, 3)
    };

    const aiResponse = await askSenseiAI(userMsg, context);
    setMessages(prev => [...prev, { role: 'ai', text: aiResponse || 'Ops, tive um erro.' }]);
    setIsLoading(false);
  };

  return (
    <div className={`fixed bottom-4 right-4 z-[60] ${isOpen ? 'inset-x-4 bottom-4 md:inset-auto md:right-6 md:bottom-6' : ''}`}>
      {isOpen ? (
        <div className="bg-white w-full md:w-96 h-[80vh] md:h-[500px] rounded-3xl shadow-2xl border border-slate-200 flex flex-col overflow-hidden animate-slideUp">
          <div className="bg-indigo-600 p-4 text-white flex items-center justify-between shrink-0">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-white/20 rounded-lg shrink-0">
                <Bot size={18} />
              </div>
              <div>
                <h4 className="font-bold text-sm">Sensei AI</h4>
                <p className="text-[10px] text-indigo-100 uppercase tracking-widest font-bold">Inteligência Artificial</p>
              </div>
            </div>
            <button onClick={() => setIsOpen(false)} className="hover:bg-white/20 p-2 rounded-xl transition-colors shrink-0">
              <X size={20} />
            </button>
          </div>

          <div ref={scrollRef} className="flex-1 p-4 space-y-4 overflow-y-auto bg-slate-50">
            {messages.map((m, i) => (
              <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[90%] md:max-w-[85%] p-3 rounded-2xl text-sm ${
                  m.role === 'user' 
                    ? 'bg-indigo-600 text-white rounded-tr-none shadow-md' 
                    : 'bg-white text-slate-700 rounded-tl-none border border-slate-200 shadow-sm'
                }`}>
                  {m.text}
                </div>
              </div>
            ))}
            {isLoading && (
              <div className="flex justify-start">
                <div className="bg-white border border-slate-200 p-3 rounded-2xl rounded-tl-none flex items-center gap-2">
                  <div className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce"></div>
                  <div className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce delay-75"></div>
                  <div className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce delay-150"></div>
                </div>
              </div>
            )}
          </div>

          <div className="p-3 md:p-4 border-t border-slate-100 bg-white shrink-0">
            <div className="flex gap-2">
              <input 
                type="text" 
                placeholder="Como posso ajudar?"
                className="flex-1 bg-slate-100 border-none rounded-xl px-4 py-2 text-sm focus:ring-2 focus:ring-indigo-500 transition-all outline-none min-w-0"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSend()}
              />
              <button 
                onClick={handleSend}
                disabled={isLoading}
                className="bg-indigo-600 text-white p-2 rounded-xl hover:bg-indigo-700 disabled:opacity-50 transition-all shrink-0"
              >
                <Send size={18} />
              </button>
            </div>
          </div>
        </div>
      ) : (
        <button 
          onClick={() => setIsOpen(true)}
          className="w-14 h-14 bg-indigo-600 text-white rounded-full flex items-center justify-center shadow-xl hover:bg-indigo-700 hover:scale-110 transition-all group"
          aria-label="Abrir assistente"
        >
          <Sparkles className="group-hover:rotate-12 transition-transform" />
        </button>
      )}
    </div>
  );
};

export default AIAssistant;
