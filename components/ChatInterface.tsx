
import React, { useState, useEffect, useRef } from 'react';
import { User, Message, MessageType } from '../types';
import MessageItem from './MessageItem';
import { GoogleGenAI } from "@google/genai";

interface ChatInterfaceProps {
  user: User;
  onLogout: () => void;
}

const ChatInterface: React.FC<ChatInterfaceProps> = ({ user, onLogout }) => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputText, setInputText] = useState('');
  const [isConnected, setIsConnected] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  // Mock Socket logic for internal demo purposes (if server isn't running)
  // In a real scenario, we'd use io("http://localhost:5000")
  useEffect(() => {
    setIsConnected(true);
    
    // Welcome message
    const welcome: Message = {
      id: 'system-' + Date.now(),
      username: 'System',
      text: `Welcome to Pulse, ${user.username}!`,
      timestamp: Date.now(),
      type: MessageType.SYSTEM
    };
    setMessages([welcome]);

    // Handle system join message simulation
    const timeout = setTimeout(() => {
        addMessage('System', `${user.username} joined the chat.`, MessageType.SYSTEM);
    }, 500);

    return () => clearTimeout(timeout);
  }, [user.username]);

  // Auto-scroll effect
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const addMessage = (username: string, text: string, type: MessageType = MessageType.CHAT) => {
    const newMessage: Message = {
      id: Math.random().toString(36).substr(2, 9),
      username,
      text,
      timestamp: Date.now(),
      type,
      isMe: username === user.username
    };
    setMessages(prev => [...prev, newMessage]);
  };

  const handleSendMessage = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!inputText.trim()) return;

    const text = inputText.trim();
    setInputText('');
    addMessage(user.username, text);

    // AI Integration Feature
    if (text.toLowerCase().startsWith('!ai ') || text.toLowerCase().includes('gemini')) {
      handleGeminiResponse(text.replace('!ai ', ''));
    }
  };

  const handleGeminiResponse = async (prompt: string) => {
    try {
      // Simulate typing state
      const typingId = 'typing-' + Date.now();
      const typingMessage: Message = {
        id: typingId,
        username: 'Gemini Assistant',
        text: 'Thinking...',
        timestamp: Date.now(),
        type: MessageType.SYSTEM
      };
      setMessages(prev => [...prev, typingMessage]);

      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: prompt,
        config: {
          systemInstruction: 'You are a helpful chat assistant in a real-time messaging app. Keep your responses concise (under 50 words) and friendly.',
          temperature: 0.7,
        }
      });

      // Remove typing message and add real response
      setMessages(prev => prev.filter(m => m.id !== typingId));
      addMessage('Gemini Assistant', response.text || 'I encountered an error processing that.');
    } catch (err) {
      console.error("Gemini Error:", err);
      setMessages(prev => prev.filter(m => !m.id.startsWith('typing-')));
      addMessage('System', 'AI Assistant is currently unavailable.', MessageType.SYSTEM);
    }
  };

  return (
    <div className="flex-1 flex flex-col max-w-6xl mx-auto w-full h-full md:p-4 md:py-8 overflow-hidden">
      {/* Header */}
      <header className="flex items-center justify-between px-6 py-4 bg-slate-900/40 backdrop-blur-lg border border-slate-800 md:rounded-t-3xl border-b md:border-b-slate-800">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center">
            <i className="fas fa-bolt text-lg text-white"></i>
          </div>
          <div>
            <h1 className="font-bold text-lg leading-tight">Pulse Chat</h1>
            <div className="flex items-center gap-1.5">
              <span className={`w-2 h-2 rounded-full ${isConnected ? 'bg-emerald-500 animate-pulse' : 'bg-slate-600'}`}></span>
              <span className="text-[10px] text-slate-400 uppercase tracking-widest font-semibold">
                {isConnected ? 'Online' : 'Reconnecting...'}
              </span>
            </div>
          </div>
        </div>
        
        <div className="flex items-center gap-4">
          <div className="hidden sm:flex flex-col items-end">
            <span className="text-xs font-semibold text-slate-500 uppercase">Signed in as</span>
            <span className="text-sm font-bold text-indigo-400">{user.username}</span>
          </div>
          <button 
            onClick={onLogout}
            className="w-10 h-10 flex items-center justify-center bg-slate-800 hover:bg-rose-500/20 hover:text-rose-400 rounded-xl transition-all"
            title="Logout"
          >
            <i className="fas fa-sign-out-alt"></i>
          </button>
        </div>
      </header>

      {/* Main Chat Area */}
      <main 
        ref={scrollRef}
        className="flex-1 overflow-y-auto p-4 sm:p-6 bg-slate-900/20 backdrop-blur-sm space-y-4 scroll-smooth border-x border-slate-800/50"
      >
        {messages.map((msg) => (
          <MessageItem key={msg.id} message={msg} />
        ))}
      </main>

      {/* Input Footer */}
      <footer className="p-4 bg-slate-900/40 backdrop-blur-lg border border-slate-800 md:rounded-b-3xl border-t md:border-t-slate-800">
        <form onSubmit={handleSendMessage} className="flex items-center gap-3">
          <div className="flex-1 relative">
            <input
              type="text"
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              placeholder="Type a message... (try '!ai tell me a joke')"
              className="w-full bg-slate-800/50 border border-slate-700 rounded-2xl py-3.5 px-5 text-slate-100 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500 placeholder-slate-500 transition-all"
            />
            <div className="absolute right-3 top-1/2 -translate-y-1/2 flex items-center gap-2">
              <button type="button" className="text-slate-500 hover:text-slate-300 p-2"><i className="far fa-smile"></i></button>
            </div>
          </div>
          <button
            type="submit"
            disabled={!inputText.trim()}
            className="w-12 h-12 flex items-center justify-center bg-indigo-600 hover:bg-indigo-500 disabled:bg-slate-800 disabled:text-slate-600 rounded-2xl text-white transition-all active:scale-95 shadow-lg shadow-indigo-600/20"
          >
            <i className="fas fa-paper-plane"></i>
          </button>
        </form>
      </footer>
    </div>
  );
};

export default ChatInterface;
