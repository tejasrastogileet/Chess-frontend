import { MessageCircle, Send } from 'lucide-react';
import { useEffect, useState } from 'react';
import { socket } from "../socket/SocketConnection.js";

const Chat = ({ className = "", messages, onSendMessage, roomId }) => {
  console.log(roomId);
  const [newMessage, setNewMessage] = useState('');




  function formatTime12Hour(isoTime) {
    return new Date(isoTime).toLocaleTimeString('en-IN', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: true,
    });
  }



  const handleSendMessage = (e) => {
    e.preventDefault();
    console.log("Sending message with roomId:", roomId);
    if (newMessage.trim()) {
      socket.emit("SendMessage", {
        message: newMessage,
        roomId: roomId,
      });

      const localMsg = {
        id: Date.now(),
        message: newMessage,
        isSent: true,
        time: new Date().toISOString()
      };


      onSendMessage(localMsg);
      // console.log(messages);
      setNewMessage('');
    }
  };

  return (
    <div className={`bg-gray-800/40 rounded-2xl shadow-md border border-accent-400/20 flex flex-col ${className}`}>
      {/* Header */}
      <div className="flex items-center space-x-2 p-4 border-b border-accent-400/20">
        <MessageCircle className="w-5 h-5 text-accent-400" />
        <h3 className="font-semibold text-white">Chat</h3>
      </div>

      {/* Messages */}
      <div className="flex-1 p-4 space-y-3 overflow-y-auto max-h-64">
        {messages.map((message) => (
          <div key={message.id} className={`flex ${message.isSent ? 'justify-end' : 'justify-start'}`}>
            <div className={`max-w-xs px-4 py-2 rounded-2xl ${message.isSent
              ? 'bg-gradient-to-r from-accent-500 to-accent-400 text-gray-900'
              : 'bg-gray-700/50 text-gray-300'
              }`}>
              <p className="text-sm">{message.message}</p>
              <p className={`text-xs mt-1 ${message.isSent ? 'text-gray-800' : 'text-gray-400'
                }`}>
                {message.isSent ? (
                  <span>{formatTime12Hour(message.time)}</span>
                ) : (<span>{message.time}</span>)}

              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Input */}
      <form onSubmit={handleSendMessage} className="p-4 border-t border-accent-400/20">
        <div className="flex flex-wrap items-center gap-2">
          <input
            type="text"
            value={newMessage}
            onChange={(e) => setNewMessage(e.target.value)}
            placeholder="Type a message..."
            className="flex-1 min-w-0 px-4 py-2 bg-gray-700/50 border border-accent-400/30 text-white rounded-full focus:outline-none focus:ring-2 focus:ring-accent-400 focus:border-transparent placeholder:text-gray-500"
          />
          <button
            type="submit"
            className="p-2 bg-gradient-to-r from-accent-500 to-accent-400 text-gray-900 rounded-full hover:from-accent-600 hover:to-accent-500 transition-colors disabled:opacity-50 shrink-0 font-semibold"
            disabled={!newMessage.trim()}
          >
            <Send className="w-4 h-4" />
          </button>
        </div>
      </form>
    </div>
  );
};

export default Chat;
