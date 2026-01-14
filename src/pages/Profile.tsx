import React, { useState } from 'react';
import Layout from '../components/Layout';
import { useApp } from '../context/AppContext';
import DigitalId from '../components/DigitalId';
import { User, Camera, Plus, Trash2 } from 'lucide-react';

const Profile: React.FC = () => {
  const { currentUser, plans } = useApp();
  const [activeTab, setActiveTab] = useState<'dados' | 'dependentes'>('dados');
  
  if (!currentUser) return null;
  const userPlan = plans.find(p => p.id === currentUser.planId);

  return (
    <Layout>
      <div className="p-6 max-w-5xl mx-auto">
        <h1 className="text-2xl font-bold text-gray-800 mb-6">Meu Perfil</h1>

        <div className="flex gap-4 mb-6 border-b">
           <button 
             onClick={() => setActiveTab('dados')}
             className={`pb-3 px-4 font-medium transition-colors border-b-2 ${activeTab === 'dados' ? 'border-brand text-brand' : 'border-transparent text-gray-500 hover:text-gray-700'}`}
           >
             Meus Dados
           </button>
           <button 
             onClick={() => setActiveTab('dependentes')}
             className={`pb-3 px-4 font-medium transition-colors border-b-2 ${activeTab === 'dependentes' ? 'border-brand text-brand' : 'border-transparent text-gray-500 hover:text-gray-700'}`}
           >
             Dependentes
           </button>
        </div>

        {activeTab === 'dados' ? (
           <div className="grid md:grid-cols-2 gap-8 animate-fade-in">
              <div className="space-y-6">
                 {/* User Data Form */}
                 <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                    <h3 className="font-semibold text-lg mb-4 flex items-center gap-2">
                       <User size={20} className="text-brand" /> Dados Pessoais
                    </h3>
                    <div className="space-y-4">
                       <div>
                          <label className="text-xs text-gray-500 uppercase font-semibold">Nome</label>
                          <div className="p-3 bg-gray-50 rounded border border-gray-200 text-gray-800">{currentUser.name}</div>
                       </div>
                       <div className="grid grid-cols-2 gap-4">
                          <div>
                            <label className="text-xs text-gray-500 uppercase font-semibold">CPF</label>
                            <div className="p-3 bg-gray-50 rounded border border-gray-200 text-gray-800">{currentUser.cpf}</div>
                          </div>
                          <div>
                            <label className="text-xs text-gray-500 uppercase font-semibold">Nascimento</label>
                            <div className="p-3 bg-gray-50 rounded border border-gray-200 text-gray-800">{new Date(currentUser.birthDate).toLocaleDateString('pt-BR')}</div>
                          </div>
                       </div>
                       <div>
                          <label className="text-xs text-gray-500 uppercase font-semibold">Email</label>
                          <div className="p-3 bg-gray-50 rounded border border-gray-200 text-gray-800">{currentUser.email}</div>
                       </div>
                       <div>
                          <label className="text-xs text-gray-500 uppercase font-semibold">Telefone</label>
                          <div className="p-3 bg-gray-50 rounded border border-gray-200 text-gray-800">{currentUser.phone}</div>
                       </div>
                    </div>
                 </div>

                 {/* Photo Upload Simulation */}
                 <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                    <h3 className="font-semibold text-lg mb-4 flex items-center gap-2">
                       <Camera size={20} className="text-brand" /> Foto do Perfil
                    </h3>
                    <div className="flex items-center gap-4">
                       <div className="w-20 h-20 rounded-full bg-gray-200 overflow-hidden">
                          <img src={currentUser.photoUrl} alt="User" className="w-full h-full object-cover" />
                       </div>
                       <div>
                          <label className="cursor-pointer bg-white border border-gray-300 hover:bg-gray-50 text-gray-700 font-medium py-2 px-4 rounded shadow-sm inline-flex items-center transition">
                             <span>Alterar foto</span>
                             <input type="file" className="hidden" accept="image/*" />
                          </label>
                          <p className="text-xs text-gray-400 mt-2">JPG ou PNG. Max 5MB.</p>
                       </div>
                    </div>
                 </div>
              </div>

              <div className="space-y-6">
                 <h3 className="font-semibold text-lg text-gray-700">Visualização da Carteirinha</h3>
                 <DigitalId user={currentUser} plan={userPlan} />
              </div>
           </div>
        ) : (
           <div className="animate-fade-in">
              <div className="flex justify-between items-center mb-6">
                 <h3 className="font-semibold text-lg text-gray-700">Familiares Cadastrados</h3>
                 <button className="flex items-center gap-2 bg-brand text-white px-4 py-2 rounded-lg hover:bg-brand-dark transition shadow">
                    <Plus size={18} /> Novo Dependente
                 </button>
              </div>

              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                 {currentUser.dependents.map(dep => (
                    <div key={dep.id} className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden group">
                       <div className="h-2 bg-brand"></div>
                       <div className="p-5">
                          <div className="flex justify-between items-start mb-4">
                             <img src={dep.photoUrl} alt={dep.name} className="w-12 h-12 rounded-full object-cover" />
                             <button className="text-gray-400 hover:text-red-500 transition">
                                <Trash2 size={18} />
                             </button>
                          </div>
                          <h4 className="font-bold text-gray-800">{dep.name}</h4>
                          <p className="text-sm text-gray-500 mb-2">Dependente</p>
                          <div className="text-xs text-gray-400 space-y-1">
                             <p>CPF: {dep.cpf}</p>
                             <p>Cartão: {dep.cardId}</p>
                          </div>
                          <button className="w-full mt-4 py-2 border border-brand text-brand rounded text-sm font-medium hover:bg-blue-50 transition">
                             Ver Carteirinha
                          </button>
                       </div>
                    </div>
                 ))}
                 
                 {currentUser.dependents.length === 0 && (
                    <div className="col-span-full py-12 text-center bg-gray-50 rounded-xl border border-dashed border-gray-300">
                       <p className="text-gray-500">Nenhum dependente cadastrado.</p>
                    </div>
                 )}
              </div>
           </div>
        )}
      </div>
    </Layout>
  );
};

export default Profile;