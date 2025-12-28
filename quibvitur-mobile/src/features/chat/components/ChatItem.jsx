import PropTypes from 'prop-types';
import { Link } from 'react-router-dom';

const ChatItem = ({ chat }) => {
  return (
    <Link
      to={`/chats/${chat.id}`}
      className="flex items-center p-3 hover:bg-gray-100 transition-colors duration-200 border-b border-gray-200"
    >
      <img src={chat.avatar} alt={chat.name} className="w-14 h-14 rounded-full mr-4 object-cover" />
      <div className="flex-grow">
        <div className="flex justify-between items-center">
          <h3 className="font-bold text-gray-800">{chat.name}</h3>
          <p className="text-xs text-gray-500">{chat.timestamp}</p>
        </div>
        <div className="flex justify-between items-start mt-1">
          <p className="text-sm text-gray-600 truncate w-5/6">{chat.lastMessage}</p>
          {chat.unread > 0 && (
            <span className="bg-blue-500 text-white text-xs font-bold w-5 h-5 flex items-center justify-center rounded-full">
              {chat.unread}
            </span>
          )}
        </div>
      </div>
    </Link>
  );
};

ChatItem.propTypes = {
  chat: PropTypes.shape({
    id: PropTypes.string.isRequired,
    avatar: PropTypes.string.isRequired,
    name: PropTypes.string.isRequired,
    lastMessage: PropTypes.string.isRequired,
    timestamp: PropTypes.string.isRequired,
    unread: PropTypes.number.isRequired,
  }).isRequired,
};

export default ChatItem;
