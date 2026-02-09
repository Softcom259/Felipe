
import React, { useState, useMemo } from 'react';
import { Search, Filter, Download, Plus, MoreHorizontal, MessageCircle, AlertCircle, Shield, Trash2, X } from 'lucide-react';
import { MOCK_STUDENTS } from '../constants';
import { Student } from '../types';
import MessageModal from './MessageModal';
import AddStudentModal from './AddStudentModal';

interface StudentsProps {
  unitId: string;
}

const Students: React.FC<StudentsProps> = ({ unitId }) => {
  const [students, setStudents] = useState<Student[]>(MOCK_STUDENTS);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedStudent, setSelectedStudent] = useState<Student | null>(null);
  const [studentToDelete, setStudentToDelete] = useState<Student | null>(null);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);

  // Filtra por unidade e depois por busca
  const filteredStudents = useMemo(() => {
    return students
      .filter(s => s.unitId === unitId)
      .filter(s => 
        s.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
        s.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
        s.athleteId.toLowerCase().includes(searchTerm.toLowerCase())
      );
  }, [students, unitId, searchTerm]);

  const handleAddStudent = (newStudent: Student) => {
    setStudents([newStudent, ...students]);
  };

  const handleConfirmDelete = () => {
    if (studentToDelete) {
      setStudents(students.filter(s => s.id !== studentToDelete.id));
      setStudentToDelete(null);
    }
  };

  return (
    <div className="space-y-4 md:space-y-6 animate-fadeIn" key={unitId}>
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl md:text-2xl font-bold text-slate-900">Gestão de Atletas</h1>
          <p className="text-sm text-slate-500">Alunos matriculados nesta unidade.</p>
        </div>
        <button 
          onClick={() => setIsAddModalOpen(true)}
          className="flex items-center justify-center gap-2 px-4 py-2.5 bg-indigo-600 text-white rounded-xl hover:bg-indigo-700 transition-all shadow-md font-semibold active:scale-95 text-sm"
        >
          <Plus size={18} />
          <span>Cadastrar Atleta</span>
        </button>
      </div>

      <div className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden">
        <div className="p-3 md:p-4 border-b border-slate-100 flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
            <input 
              type="text" 
              placeholder="Buscar nesta unidade..."
              className="w-full pl-9 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500/20 transition-all text-sm"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <div className="flex gap-2">
            <button className="flex-1 sm:flex-none flex items-center justify-center gap-2 px-3 py-2 border border-slate-200 rounded-xl text-slate-600 hover:bg-slate-50 transition-colors text-xs">
              <Filter size={16} />
              <span>Filtros</span>
            </button>
            <button className="flex-1 sm:flex-none flex items-center justify-center gap-2 px-3 py-2 border border-slate-200 rounded-xl text-slate-600 hover:bg-slate-50 transition-colors text-xs">
              <Download size={16} />
              <span>Exportar</span>
            </button>
          </div>
        </div>

        <div className="overflow-x-auto relative">
          <table className="w-full text-left min-w-[700px]">
            <thead className="bg-slate-50 text-slate-500 text-[10px] font-bold uppercase tracking-widest">
              <tr>
                <th className="px-4 md:px-6 py-4">Registro / Atleta</th>
                <th className="px-4 md:px-6 py-4">Modalidade</th>
                <th className="px-4 md:px-6 py-4">Ficha Técnica</th>
                <th className="px-4 md:px-6 py-4">Status</th>
                <th className="px-4 md:px-6 py-4">Presença</th>
                <th className="px-4 md:px-6 py-4 text-right">Ações</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredStudents.length > 0 ? (
                filteredStudents.map((student) => (
                  <tr key={student.id} className="hover:bg-slate-50/50 transition-colors group animate-fadeIn">
                    <td className="px-4 md:px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="flex flex-col min-w-0">
                           <span className="text-[9px] font-bold text-indigo-600 bg-indigo-50 px-1 py-0.5 rounded w-fit mb-1 truncate">{student.athleteId}</span>
                           <p className="text-sm font-bold text-slate-800 truncate">{student.name}</p>
                           <p className="text-[10px] text-slate-400 truncate">{student.email}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 md:px-6 py-4">
                      <div className="flex items-center gap-2">
                        <Shield size={14} className="text-slate-300 shrink-0" />
                        <span className="text-xs md:text-sm text-slate-700 truncate">{student.modality}</span>
                      </div>
                    </td>
                    <td className="px-4 md:px-6 py-4">
                      <div className="flex flex-col gap-1">
                        <span className={`px-2 py-0.5 rounded text-[10px] font-bold border w-fit ${getBeltStyles(student.belt)}`}>
                          {student.belt}
                        </span>
                        <span className="text-[10px] text-slate-400 truncate">{student.weight}kg • {student.height}m</span>
                      </div>
                    </td>
                    <td className="px-4 md:px-6 py-4">
                      <div className="flex items-center gap-2">
                        <span className={`w-2 h-2 rounded-full shrink-0 ${getStatusColor(student.status)}`}></span>
                        <span className="text-xs md:text-sm font-medium text-slate-700">{student.status}</span>
                      </div>
                    </td>
                    <td className="px-4 md:px-6 py-4 text-xs md:text-sm text-slate-500">{new Date(student.lastPresence).toLocaleDateString('pt-BR')}</td>
                    <td className="px-4 md:px-6 py-4 text-right">
                      <div className="flex items-center justify-end gap-1 md:gap-2">
                        <button 
                          onClick={() => setSelectedStudent(student)}
                          className={`p-2 rounded-lg transition-all ${
                            student.status === 'Atrasado' 
                              ? 'text-red-500 hover:bg-red-50' 
                              : 'text-slate-400 hover:text-indigo-600 hover:bg-indigo-50'
                          }`}
                          title="Enviar Mensagem"
                        >
                          {student.status === 'Atrasado' ? <AlertCircle size={18} /> : <MessageCircle size={18} />}
                        </button>
                        <button 
                          onClick={() => setStudentToDelete(student)}
                          className="p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-all"
                          title="Excluir Atleta"
                        >
                          <Trash2 size={18} />
                        </button>
                        <button className="p-2 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg transition-all">
                          <MoreHorizontal size={18} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={6} className="px-6 py-10 text-center text-slate-500 text-sm">
                    Nenhum atleta nesta unidade para sua busca.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
          <div className="absolute right-0 top-0 bottom-0 w-8 bg-gradient-to-l from-white/80 to-transparent pointer-events-none sm:hidden"></div>
        </div>
      </div>

      {/* Modal de Confirmação de Exclusão */}
      {studentToDelete && (
        <div className="fixed inset-0 bg-black/50 z-[110] flex items-center justify-center p-4 backdrop-blur-sm animate-fadeIn">
          <div className="bg-white w-full max-w-sm rounded-3xl shadow-2xl overflow-hidden animate-slideUp">
            <div className="p-6 text-center">
              <div className="w-16 h-16 bg-red-50 text-red-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <Trash2 size={32} />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-2">Excluir Atleta?</h3>
              <p className="text-sm text-slate-500 mb-6">
                Tem certeza que deseja remover <strong>{studentToDelete.name}</strong>? Esta ação não poderá ser desfeita e todos os registros dele serão perdidos.
              </p>
              <div className="flex gap-3">
                <button 
                  onClick={() => setStudentToDelete(null)}
                  className="flex-1 px-4 py-3 border border-slate-200 text-slate-600 font-bold rounded-2xl hover:bg-slate-50 transition-all"
                >
                  Cancelar
                </button>
                <button 
                  onClick={handleConfirmDelete}
                  className="flex-1 px-4 py-3 bg-red-600 text-white font-bold rounded-2xl hover:bg-red-700 transition-all shadow-lg shadow-red-100"
                >
                  Sim, Excluir
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      <AddStudentModal 
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        onAdd={handleAddStudent}
        unitId={unitId}
      />

      {selectedStudent && (
        <MessageModal 
          isOpen={!!selectedStudent} 
          onClose={() => setSelectedStudent(null)}
          studentName={selectedStudent.name}
          studentPhone={selectedStudent.phone}
          studentStatus={selectedStudent.status}
        />
      )}
    </div>
  );
};

const getBeltStyles = (belt: string) => {
  switch (belt) {
    case 'Branca': return 'bg-white border-slate-300 text-slate-700';
    case 'Amarela': return 'bg-yellow-100 border-yellow-400 text-yellow-700';
    case 'Laranja': return 'bg-orange-100 border-orange-400 text-orange-700';
    case 'Verde': return 'bg-green-100 border-green-400 text-green-700';
    case 'Azul': return 'bg-blue-100 border-blue-400 text-blue-700';
    case 'Roxa': return 'bg-purple-100 border-purple-400 text-purple-700';
    case 'Marrom': return 'bg-amber-800 border-amber-900 text-white';
    case 'Preta': return 'bg-slate-900 border-slate-950 text-white';
    default: return 'bg-slate-100 border-slate-200 text-slate-600';
  }
};

const getStatusColor = (status: string) => {
  switch (status) {
    case 'Ativo': return 'bg-green-500';
    case 'Atrasado': return 'bg-red-500';
    case 'Inativo': return 'bg-slate-400';
    default: return 'bg-slate-400';
  }
};

export default Students;
