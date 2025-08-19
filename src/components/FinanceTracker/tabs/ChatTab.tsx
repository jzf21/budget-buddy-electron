import React, { useState, useEffect, useRef } from 'react';

interface ChatMessage {
  id: string;
  text: string;
  sender: 'user' | 'ai';
  timestamp: string;
}

// Dummy chat data
const initialMessages: ChatMessage[] = [
  {
    id: '1',
    text: 'Hello! I\'m your personal finance assistant. How can I help you today?',
    sender: 'ai',
    timestamp: '10:30 AM'
  },
  {
    id: '2',
    text: 'Can you help me analyze my spending patterns?',
    sender: 'user',
    timestamp: '10:31 AM'
  },
  {
    id: '3',
    text: 'Of course! Based on your recent transactions, I can see you\'ve spent the most on dining and entertainment. Would you like me to suggest some budgeting strategies?',
    sender: 'ai',
    timestamp: '10:31 AM'
  },
  {
    id: '4',
    text: 'Yes, that would be great!',
    sender: 'user',
    timestamp: '10:32 AM'
  },
  {
    id: '5',
    text: 'Here are some tips:\n\n1. Set a monthly limit for dining out\n2. Look for free entertainment alternatives\n3. Cook more meals at home\n4. Track your daily expenses\n\nWould you like me to help you set up a budget plan?',
    sender: 'ai',
    timestamp: '10:32 AM'
  }
];

export const ChatTab: React.FC = () => {
  const [messages, setMessages] = useState<ChatMessage[]>(initialMessages);
  const [inputText, setInputText] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSendMessage = () => {
    if (inputText.trim()) {
      const newMessage: ChatMessage = {
        id: Date.now().toString(),
        text: inputText.trim(),
        sender: 'user',
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };

      setMessages([...messages, newMessage]);
      setInputText('');

      // Simulate AI response after a short delay
      setTimeout(() => {
        const aiResponse: ChatMessage = {
          id: (Date.now() + 1).toString(),
          text: 'Thanks for your message! I\'m processing your request and will help you with your financial goals.',
          sender: 'ai',
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        };
        setMessages(prev => [...prev, aiResponse]);
      }, 1000);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSendMessage();
    }
  };

  return (
    <div className="flex flex-col h-[88vh]">
      {/* Chat Header */}
     

      {/* Messages Container */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4" >
        {messages.map((message) => (
          <div
            key={message.id}
            className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            <div
              className={`max-w-xs lg:max-w-md px-4 py-2 rounded-2xl ${
                message.sender === 'user'
                  ? 'bg-blue-500 text-white'
                  : 'bg-white/10 backdrop-blur-md border border-white/20 text-white'
              }`}
            >
              <p className="text-sm whitespace-pre-line">{message.text}</p>
              <p className={`text-xs mt-1 ${
                message.sender === 'user' ? 'text-blue-100' : 'text-white/50'
              }`}>
                {message.timestamp}
              </p>
            </div>
          </div>
        ))}
        <div ref={messagesEndRef} />
      </div>

      {/* Chat Input */}
      <div className="p-4   border-white/20 mt-auto">
        <div className="relative">
          <input
            type="text"
            placeholder="Ask about your finances..."
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            onKeyPress={(e) => e.key === "Enter" && handleSendMessage()}
            className="w-full pl-4 pr-12 py-3 bg-white/10 backdrop-blur-sm rounded-full border border-white/20 text-white placeholder-white/50 focus:bg-white/20 focus:ring-2 focus:ring-blue-400 focus:outline-none transition-all"
          />
          <button
            onClick={handleSendMessage}
            disabled={!inputText.trim()}
            className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 bg-blue-500/80 hover:bg-blue-500 text-white rounded-full border border-blue-400/30 backdrop-blur-sm transition-all duration-200 disabled:opacity-50 flex items-center justify-center"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"
              />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
};