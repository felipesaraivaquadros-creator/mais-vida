import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { Users, Stethoscope, FileText, Plus, Trash2, LogOut } from 'lucide-react';

const Admin: React.FC = () => {
  const { doctors, procedures, addDoctor, removeDoctor, logout } = useApp();
  const [activeTab, setActiveTab] = useState<'doctors' | 'procedures'>('doctors');
  const navigate = useNavigate();

  // Simple state for new doctor form
  const [newDoc, setNewDoc] = useState({ name: '', specialty: '', crm: '' });

  const handleAddDoctor = (e: React.FormEvent) => {
    e.preventDefault();
    addDoctor({
      id: Date.now().toString(),
      name: newDoc.name,
      specialty: newDoc.specialty,
      crm: newDoc.crm,
      photoUrl: `https://picsum.photos/seed/${Date.now()}/200/200`,
      availableHours: ['09:00', '14:00']
    });
    setNewDoc({ name: '', specialty: '', crm: '' });
  };

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <div className="min-h-screen bg-gray-100 flex">
      {/* Admin Sidebar */}
      <aside className="w-64 bg-slate-900 text-white flex flex-col">
         <div className="p-6">
            <h1 className="text-xl font-bold text-brand-light">Mais Vida <span className="text-white text-xs font-normal opacity-50 block">Painel Admin</span></h1>
         </div>
         <nav className="flex-1 px-4 space-y-2">
            <button 
              onClick={() => setActiveTab('doctors')}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded text-left transition ${activeTab === 'doctors' ? 'bg-brand text-white' : 'text-slate-400 hover:text-white hover:bg-slate-800'}`}
            >
              <Stethoscope size={18} /> Médicos
            </button>
            <button 
              onClick={() => setActiveTab('procedures')}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded text-left transition ${activeTab === 'procedures' ? 'bg-brand text-white' : 'text-slate-400 hover:text-white hover:bg-slate-800'}`}
            >
              <FileText size={18} /> Procedimentos
            </button>
            <button className="w-full flex items-center gap-3 px-4 py-3 rounded text-left text-slate-400 hover:text-white hover:bg-slate-800 cursor-not-allowed opacity-50">
              <Users size={18} /> Usuários
            </button>
         </nav>
         <div className="p-4">
            <button onClick={handleLogout} className="flex items-center gap-2 text-red-400 hover:text-red-300">
               <LogOut size={18} /> Sair
            </button>
         </div>
      </aside>

      {/* Content */}
      <main className="flex-1 p-8 overflow-y-auto">
         {activeTab === 'doctors' && (
            <div>
               <h2 className="text-2xl font-bold text-gray-800 mb-6">Gerenciar Médicos</h2>
               
               {/* Add Doctor Form */}
               <div className="bg-white p-6 rounded-lg shadow-sm mb-8">
                  <h3 className="font-semibold mb-4">Cadastrar Novo Médico</h3>
                  <form onSubmit={handleAddDoctor} className="flex gap-4 items-end">
                     <div className="flex-1">
                        <label className="block text-xs font-medium text-gray-500 mb-1">Nome</label>
                        <input required value={newDoc.name} onChange={e => setNewDoc({...newDoc, name: e.target.value})} className="w-full border p-2 rounded" placeholder="Dr. Fulano" />
                     </div>
                     <div className="flex-1">
                        <label className="block text-xs font-medium text-gray-500 mb-1">Especialidade</label>
                        <input required value={newDoc.specialty} onChange={e => setNewDoc({...newDoc, specialty: e.target.value})} className="w-full border p-2 rounded" placeholder="Cardiologia" />
                     </div>
                     <div className="w-32">
                        <label className="block text-xs font-medium text-gray-500 mb-1">CRM</label>
                        <input required value={newDoc.crm} onChange={e => setNewDoc({...newDoc, crm: e.target.value})} className="w-full border p-2 rounded" placeholder="12345" />
                     </div>
                     <button type="submit" className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700 flex items-center gap-2">
                        <Plus size={18} /> Adicionar
                     </button>
                  </form>
               </div>

               {/* List */}
               <div className="bg-white rounded-lg shadow-sm overflow-hidden">
                  <table className="w-full text-left">
                     <thead className="bg-gray-50 border-b">
                        <tr>
                           <th className="p-4 font-medium text-gray-500">Médico</th>
                           <th className="p-4 font-medium text-gray-500">Especialidade</th>
                           <th className="p-4 font-medium text-gray-500">CRM</th>
                           <th className="p-4 font-medium text-gray-500 text-right">Ações</th>
                        </tr>
                     </thead>
                     <tbody className="divide-y">
                        {doctors.map(doc => (
                           <tr key={doc.id} className="hover:bg-gray-50">
                              <td className="p-4 flex items-center gap-3">
                                 <img src={doc.photoUrl} alt="" className="w-8 h-8 rounded-full bg-gray-200" />
                                 {doc.name}
                              </td>
                              <td className="p-4">{doc.specialty}</td>
                              <td className="p-4 text-gray-500 text-sm">{doc.crm}</td>
                              <td className="p-4 text-right">
                                 <button onClick={() => removeDoctor(doc.id)} className="text-red-500 hover:text-red-700">
                                    <Trash2 size={18} />
                                 </button>
                              </td>
                           </tr>
                        ))}
                     </tbody>
                  </table>
               </div>
            </div>
         )}

         {activeTab === 'procedures' && (
            <div>
               <h2 className="text-2xl font-bold text-gray-800 mb-6">Tabela de Preços e Procedimentos</h2>
               <div className="bg-white rounded-lg shadow-sm overflow-hidden">
                  <table className="w-full text-left">
                     <thead className="bg-gray-50 border-b">
                        <tr>
                           <th className="p-4 font-medium text-gray-500">Procedimento</th>
                           <th className="p-4 font-medium text-gray-500">Descrição</th>
                           <th className="p-4 font-medium text-gray-500">Especialidade</th>
                           <th className="p-4 font-medium text-gray-500">Preço (R$)</th>
                        </tr>
                     </thead>
                     <tbody className="divide-y">
                        {procedures.map(proc => (
                           <tr key={proc.id} className="hover:bg-gray-50">
                              <td className="p-4 font-medium">{proc.name}</td>
                              <td className="p-4 text-gray-500 text-sm">{proc.description}</td>
                              <td className="p-4 text-sm">{proc.specialtyLinked}</td>
                              <td className="p-4 text-brand font-bold">R$ {proc.price.toFixed(2)}</td>
                           </tr>
                        ))}
                     </tbody>
                  </table>
               </div>
               <p className="mt-4 text-gray-400 text-sm text-center">Modo de visualização apenas. Edição habilitada na versão Pro.</p>
            </div>
         )}
      </main>
    </div>
  );
};

export default Admin;