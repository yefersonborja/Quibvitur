import { useState } from 'react';
import { chatZones } from '../../data/chats';
import ChatItem from './components/ChatItem';
import { Search } from 'lucide-react';

const ChatsPage = () => {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredChats = chatZones.filter(chat =>
    chat.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="h-full flex flex-col">
      {/* Search Bar */}
      <div className="p-4 bg-white border-b border-gray-200">
        <div className="relative">
          <input
            type="text"
            placeholder="Buscar chat por zona..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 rounded-full bg-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
        </div>
      </div>

      {/* Chat List */}
      <div className="flex-grow overflow-y-auto">
        {filteredChats.length > 0 ? (
          filteredChats.map(chat => (
            <ChatItem key={chat.id} chat={chat} />
          ))
        ) : (
          <p className="text-center text-gray-500 mt-8">No se encontraron chats.</p>
        )}
      </div>
    </div>
  );
};

export default ChatsPage;
