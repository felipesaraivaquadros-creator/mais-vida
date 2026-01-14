import React from 'react';
import { User, Plan } from '../types';
import { QrCode, User as UserIcon } from 'lucide-react';

interface DigitalIdProps {
  user: User;
  plan?: Plan;
}

const DigitalId: React.FC<DigitalIdProps> = ({ user, plan }) => {
  return (
    <div className="w-full max-w-sm mx-auto bg-gradient-to-br from-brand to-brand-dark rounded-2xl shadow-xl overflow-hidden text-white relative">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-32 h-32 bg-white opacity-10 rounded-full -mr-10 -mt-10 pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 w-24 h-24 bg-white opacity-10 rounded-full -ml-8 -mb-8 pointer-events-none"></div>

      <div className="p-6 relative z-10">
        <div className="flex justify-between items-start mb-6">
          <div>
            <h2 className="text-xl font-bold tracking-tight">Mais Vida</h2>
            <p className="text-xs opacity-80 uppercase tracking-widest">Carteira Digital</p>
          </div>
          <div className="w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center backdrop-blur-sm">
             <UserIcon className="text-white w-6 h-6" />
          </div>
        </div>

        <div className="flex gap-4 mb-6">
          <div className="w-24 h-24 rounded-lg bg-white p-1 shadow-md shrink-0">
             {user.photoUrl ? (
                 <img src={user.photoUrl} alt={user.name} className="w-full h-full object-cover rounded" />
             ) : (
                 <div className="w-full h-full bg-gray-200 rounded flex items-center justify-center text-gray-400">
                     <UserIcon />
                 </div>
             )}
          </div>
          <div className="flex flex-col justify-center gap-1">
             <div>
                <p className="text-xs opacity-70">Nome do Beneficiário</p>
                <p className="font-semibold text-lg leading-tight">{user.name}</p>
             </div>
             <div>
                <p className="text-xs opacity-70">CPF</p>
                <p className="font-medium">{user.cpf}</p>
             </div>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4 mb-6 text-sm">
           <div className="bg-white/10 p-2 rounded backdrop-blur-sm">
             <p className="text-xs opacity-70">Plano</p>
             <p className="font-semibold truncate">{plan?.name || 'Standard'}</p>
           </div>
           <div className="bg-white/10 p-2 rounded backdrop-blur-sm">
             <p className="text-xs opacity-70">Matrícula</p>
             <p className="font-semibold">{user.cardId}</p>
           </div>
           <div className="bg-white/10 p-2 rounded backdrop-blur-sm">
             <p className="text-xs opacity-70">Categoria</p>
             <p className="font-semibold capitalize">{user.userType === 'titular' ? 'Titular' : 'Dependente'}</p>
           </div>
           <div className="bg-white/10 p-2 rounded backdrop-blur-sm">
             <p className="text-xs opacity-70">Validade</p>
             <p className="font-semibold">{user.validity}</p>
           </div>
        </div>

        <div className="flex items-center justify-between bg-white rounded-xl p-3 text-brand-dark">
            <div className="text-xs">
                <p className="font-bold">Status: <span className="text-green-600 uppercase">{user.status}</span></p>
                <p className="opacity-70 mt-1">Apresente este QR Code</p>
            </div>
            <div className="w-12 h-12">
                <QrCode className="w-full h-full text-brand-dark" />
            </div>
        </div>
      </div>
    </div>
  );
};

export default DigitalId;