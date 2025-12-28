import { useAuthStore } from '../../app/store';
import { useNavigate } from 'react-router-dom';
import { User, Bookmark, Award, Settings, LogOut, ChevronRight } from 'lucide-react';

const ProfileMenuItem = ({ icon, text, onClick }) => (
    <button onClick={onClick} className="flex items-center w-full text-left p-4 bg-white hover:bg-gray-50 transition-colors duration-200">
        <div className="mr-4 text-blue-500">{icon}</div>
        <span className="flex-grow text-gray-800 font-medium">{text}</span>
        <ChevronRight size={20} className="text-gray-400" />
    </button>
);

const ProfilePage = () => {
  const { user, logout } = useAuthStore();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  if (!user) {
    return null; // O un spinner de carga
  }

  return (
    <div className="bg-gray-100 min-h-full">
        {/* Profile Header */}
        <div className="bg-white pt-8 pb-6 text-center shadow-sm">
            <div className="relative inline-block">
                <img
                    src={`https://i.pravatar.cc/150?u=${user.id}`}
                    alt="Avatar"
                    className="w-24 h-24 rounded-full mx-auto border-4 border-blue-200"
                />
            </div>
            <h2 className="text-2xl font-bold mt-3">{user.email.split('@')[0]}</h2>
            <p className="text-gray-500">{user.email}</p>
        </div>

        {/* Gamification/Stats */}
        <div className="grid grid-cols-3 gap-px bg-gray-200 text-center my-4">
            <div className="bg-white p-3">
                <p className="font-bold text-lg">12</p>
                <p className="text-sm text-gray-500">Zonas Capturadas</p>
            </div>
             <div className="bg-white p-3">
                <p className="font-bold text-lg">8</p>
                <p className="text-sm text-gray-500">Guardados</p>
            </div>
             <div className="bg-white p-3">
                <p className="font-bold text-lg">1,250</p>
                <p className="text-sm text-gray-500">Puntos</p>
            </div>
        </div>

        {/* Menu */}
        <div className="space-y-px">
            <ProfileMenuItem icon={<User size={24} />} text="Editar Perfil" onClick={() => alert('Próximamente')} />
            <ProfileMenuItem icon={<Bookmark size={24} />} text="Destinos Guardados" onClick={() => alert('Próximamente')} />
            <ProfileMenuItem icon={<Award size={24} />} text="Pasaporte y Logros" onClick={() => alert('Próximamente')} />
            <ProfileMenuItem icon={<Settings size={24} />} text="Configuración" onClick={() => alert('Próximamente')} />
        </div>

        {/* Logout Button */}
        <div className="mt-6 px-4">
             <button
                onClick={handleLogout}
                className="w-full flex items-center justify-center p-3 bg-red-500 text-white font-bold rounded-lg shadow hover:bg-red-600 transition-colors"
             >
                <LogOut size={20} className="mr-2" />
                Cerrar Sesión
            </button>
        </div>
    </div>
  );
};

export default ProfilePage;
