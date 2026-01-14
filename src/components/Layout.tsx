import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Home, Calendar, User, CreditCard, LogOut, Settings } from 'lucide-react';
import { useAppContext } from '../context/AppContext';

interface LayoutProps {
  children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const { logout, profile } = useAppContext();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const navItems = [
    { label: 'Início', path: '/home', icon: Home },
    { label: 'Agendar', path: '/schedule', icon: Calendar },
    { label: 'Carteirinha', path: '/digital-id', icon: CreditCard },
    { label: 'Perfil', path: '/profile', icon: User },
  ];

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col md:flex-row">
      {/* Sidebar for Desktop */}
      <aside className="hidden md:flex flex-col w-64 bg-white shadow-lg z-10">
        <div className="p-6 border-b">
           <h1 className="text-2xl font-bold text-brand flex items-center gap-2">
             Mais Vida
           </h1>
        </div>
        <nav className="flex-1 p-4 space-y-2">
           {navItems.map((item) => (
             <button
                key={item.path}
                onClick={() => navigate(item.path)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${location.pathname === item.path ? 'bg-brand text-white' : 'text-gray-600 hover:bg-gray-100'}`}
             >
                <item.icon size={20} />
                <span>{item.label}</span>
             </button>
           ))}
           <div className="my-4 border-t border-gray-100"></div>
           <button
             onClick={() => navigate('/admin')}
             className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-gray-500 hover:bg-gray-100 transition-colors"
           >
             <Settings size={20} />
             <span>Admin</span>
           </button>
        </nav>
        <div className="p-4 border-t">
          <button onClick={handleLogout} className="w-full flex items-center gap-2 text-red-500 hover:bg-red-50 p-2 rounded">
             <LogOut size={18} />
             <span>Sair</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto h-screen pb-20 md:pb-0">
        {children}
      </main>

      {/* Mobile Bottom Navigation */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 bg-white shadow-[0_-2px_10px_rgba(0,0,0,0.05)] flex justify-around p-3 z-50">
        {navItems.map((item) => (
          <button
            key={item.path}
            onClick={() => navigate(item.path)}
            className={`flex flex-col items-center gap-1 text-xs ${location.pathname === item.path ? 'text-brand' : 'text-gray-400'}`}
          >
            <item.icon size={24} />
            <span>{item.label}</span>
          </button>
        ))}
      </div>
    </div>
  );
};

export default Layout;