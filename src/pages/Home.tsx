import React from 'react';
import Layout from '../components/Layout';
import { useApp } from '../context/AppContext';
import { CalendarPlus, UserPlus, FileText, Search, Activity } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const Home: React.FC = () => {
  const { currentUser, appointments } = useApp();
  const navigate = useNavigate();

  const actions = [
    { label: 'Novo Agendamento', icon: CalendarPlus, path: '/schedule', color: 'bg-brand' },
    { label: 'Meus Dependentes', icon: UserPlus, path: '/profile', color: 'bg-indigo-500' },
    { label: 'Exames e Resultados', icon: FileText, path: '/home', color: 'bg-emerald-500' },
    { label: 'Buscar Médicos', icon: Search, path: '/doctors', color: 'bg-orange-500' },
  ];

  return (
    <Layout>
      <div className="p-6 max-w-5xl mx-auto space-y-8">
        
        {/* Welcome Section */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-4 bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
           <div>
             <h2 className="text-2xl font-bold text-gray-800">Olá, {currentUser?.name.split(' ')[0]} 👋</h2>
             <p className="text-gray-500">Cuidar da sua saúde é a nossa prioridade.</p>
           </div>
           <div className="flex items-center gap-2 px-4 py-2 bg-blue-50 text-brand rounded-full text-sm font-medium">
             <Activity size={18} />
             <span>Plano {currentUser?.status}</span>
           </div>
        </div>

        {/* Quick Actions */}
        <div>
           <h3 className="text-lg font-semibold text-gray-800 mb-4">Acesso Rápido</h3>
           <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {actions.map((action, idx) => (
                <button 
                  key={idx}
                  onClick={() => navigate(action.path)}
                  className="flex flex-col items-center justify-center gap-3 p-6 bg-white rounded-xl shadow-sm hover:shadow-md transition-all border border-gray-100 group"
                >
                  <div className={`${action.color} text-white p-3 rounded-full group-hover:scale-110 transition-transform`}>
                    <action.icon size={24} />
                  </div>
                  <span className="font-medium text-gray-700 text-sm text-center">{action.label}</span>
                </button>
              ))}
           </div>
        </div>

        {/* Recent Appointments */}
        <div>
           <h3 className="text-lg font-semibold text-gray-800 mb-4">Próximos Agendamentos</h3>
           {appointments.length === 0 ? (
             <div className="bg-white p-8 rounded-xl border border-gray-100 text-center">
                <div className="bg-gray-50 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-3">
                  <CalendarPlus className="text-gray-300" size={32} />
                </div>
                <p className="text-gray-500">Nenhum agendamento futuro.</p>
                <button onClick={() => navigate('/schedule')} className="text-brand font-medium mt-2 hover:underline">Agendar agora</button>
             </div>
           ) : (
             <div className="grid gap-4">
                {appointments.slice(0, 3).map((apt, idx) => (
                  <div key={idx} className="bg-white p-4 rounded-xl border-l-4 border-brand shadow-sm flex justify-between items-center">
                     <div>
                       <p className="font-semibold text-gray-800">{apt.date} às {apt.time}</p>
                       <p className="text-sm text-gray-500">Dr(a) ID: {apt.doctorId} • {apt.procedureId}</p>
                     </div>
                     <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-xs font-medium uppercase">
                       {apt.status}
                     </span>
                  </div>
                ))}
             </div>
           )}
        </div>
      </div>
    </Layout>
  );
};

export default Home;