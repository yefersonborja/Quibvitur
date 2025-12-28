import { NavLink } from 'react-router-dom';
import { Home, Search, PlusSquare, MessageSquare, User } from 'lucide-react';

const navItems = [
  { to: '/home', icon: Home, label: 'Inicio' },
  { to: '/explore', icon: Search, label: 'Explorar' },
  { to: '/capture', icon: PlusSquare, label: 'Capturar', isCentral: true },
  { to: '/chats', icon: MessageSquare, label: 'Chats' },
  { to: '/profile', icon: User, label: 'Perfil' },
];

const BottomTabBar = () => {
  const getLinkClass = ({ isActive }) =>
    `flex flex-col items-center justify-center text-xs transition-colors duration-200 ${
      isActive ? 'text-blue-500' : 'text-gray-500'
    }`;

  const getCentralLinkClass = ({ isActive }) =>
    `flex items-center justify-center w-16 h-16 -mt-8 bg-blue-500 rounded-full shadow-lg transition-transform duration-200 transform hover:scale-110 ${
      isActive ? 'bg-blue-600' : ''
    }`;

  return (
    <nav className="fixed bottom-0 left-0 right-0 h-16 bg-white shadow-[0_-2px_10px_rgba(0,0,0,0.1)] flex justify-around items-center z-50">
      {navItems.map((item) => {
        if (item.isCentral) {
          return (
            <NavLink key={item.to} to={item.to} className={getCentralLinkClass}>
              <item.icon className="w-8 h-8 text-white" />
            </NavLink>
          );
        }
        return (
          <NavLink key={item.to} to={item.to} className={getLinkClass}>
            <item.icon className="w-6 h-6 mb-1" />
            <span>{item.label}</span>
          </NavLink>
        );
      })}
    </nav>
  );
};

export default BottomTabBar;
