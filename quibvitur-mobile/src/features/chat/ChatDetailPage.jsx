import { useState, useEffect, useRef } from 'react';
import { useParams, Navigate } from 'react-router-dom';
import { chatZones } from '../../data/chats';
import { Send, Paperclip } from 'lucide-react';

const ChatBubble = ({ message }) => (
  <div className={`flex ${message.isMe ? 'justify-end' : 'justify-start'}`}>
    <div className={`max-w-xs lg:max-w-md px-4 py-2 rounded-2xl ${message.isMe ? 'bg-blue-500 text-white' : 'bg-gray-200 text-gray-800'}`}>
      {!message.isMe && <p className="text-xs font-bold text-blue-700">{message.author}</p>}
      <p>{message.text}</p>
    </div>
  </div>
);

const ChatDetailPage = () => {
  const { id } = useParams();
  const chatZone = chatZones.find(c => c.id === id);

  const [messages, setMessages] = useState(chatZone?.channels.general || []);
  const [newMessage, setNewMessage] = useState('');
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(scrollToBottom, [messages]);

  if (!chatZone) {
    return <Navigate to="/chats" replace />;
  }

  const handleSendMessage = (e) => {
    e.preventDefault();
    if (newMessage.trim() === '') return;

    const newMsg = {
      id: `m${Date.now()}`,
      text: newMessage,
      author: 'Yo',
      isMe: true,
    };

    setMessages(prev => [...prev, newMsg]);
    setNewMessage('');

    // Simulate a reply after a short delay
    setTimeout(() => {
        const replyMsg = {
            id: `m${Date.now()+1}`,
            text: "¡Gracias por compartir!",
            author: "Comunidad",
            isMe: false,
        };
        setMessages(prev => [...prev, replyMsg]);
    }, 1500);
  };

  return (
    <div className="h-full flex flex-col bg-gray-100">
      {/* Messages Area */}
      <div className="flex-grow p-4 space-y-4 overflow-y-auto">
        {messages.map(msg => <ChatBubble key={msg.id} message={msg} />)}
        <div ref={messagesEndRef} />
      </div>

      {/* Input Area */}
      <div className="bg-white p-2 border-t border-gray-200">
        <form onSubmit={handleSendMessage} className="flex items-center space-x-2">
          <button type="button" className="p-2 text-gray-500 hover:text-blue-500">
            <Paperclip size={24} />
          </button>
          <input
            type="text"
            value={newMessage}
            onChange={(e) => setNewMessage(e.target.value)}
            placeholder="Escribe un mensaje..."
            className="flex-grow bg-gray-100 rounded-full py-2 px-4 focus:outline-none"
          />
          <button type="submit" className="p-2 bg-blue-500 text-white rounded-full hover:bg-blue-600">
            <Send size={24} />
          </button>
        </form>
      </div>
    </div>
  );
};

export default ChatDetailPage;
