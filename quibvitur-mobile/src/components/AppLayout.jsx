import { Outlet, useLocation } from 'react-router-dom';
import BottomTabBar from './BottomTabBar';
import Header from './Header';

// Helper to determine the title based on the current path
const getTitleForPath = (path) => {
  switch (path) {
    case '/home':
      return 'Quibvitur';
    case '/explore':
      return 'Explorar';
    case '/capture':
      return 'Capturar Zona';
    case '/chats':
      return 'Chats';
    case '/profile':
      return 'Mi Perfil';
    default:
      if (path.startsWith('/explore/')) return 'Detalle del Destino';
      if (path.startsWith('/chats/')) return 'Chat';
      return 'Quibvitur';
  }
};


const AppLayout = () => {
  const location = useLocation();
  const title = getTitleForPath(location.pathname);

  // Decide if back button should be shown
  const showBackButton = ![ '/home', '/explore', '/capture', '/chats', '/profile'].includes(location.pathname);

  return (
    <div className="h-full w-full flex flex-col">
      <Header title={title} onBack={showBackButton ? undefined : null} />
      <main className="flex-grow pt-16 pb-16 overflow-y-auto">
        <Outlet />
      </main>
      <BottomTabBar />
    </div>
  );
};

export default AppLayout;
