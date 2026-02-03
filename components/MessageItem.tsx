
import React from 'react';
import { Message, MessageType } from '../types';

interface MessageItemProps {
  message: Message;
}

const MessageItem: React.FC<MessageItemProps> = ({ message }) => {
  if (message.type === MessageType.SYSTEM) {
    return (
      <div className="flex justify-center my-2">
        <span className="px-4 py-1.5 bg-slate-800/40 text-slate-500 text-[10px] font-bold uppercase tracking-widest rounded-full border border-slate-800/50">
          {message.text}
        </span>
      </div>
    );
  }

  const isGemini = message.username === 'Gemini Assistant';
  const time = new Date(message.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

  return (
    <div className={`flex flex-col ${message.isMe ? 'items-end' : 'items-start'} group animate-in fade-in slide-in-from-bottom-2 duration-300`}>
      <div className={`flex items-end gap-2 max-w-[85%] sm:max-w-[70%] ${message.isMe ? 'flex-row-reverse' : 'flex-row'}`}>
        {/* Avatar */}
        <div className={`w-8 h-8 rounded-lg flex-shrink-0 flex items-center justify-center text-xs font-bold
          ${message.isMe 
            ? 'bg-indigo-600 text-white' 
            : isGemini 
              ? 'bg-emerald-600 text-white animate-pulse' 
              : 'bg-slate-700 text-slate-300'}`}
        >
          {isGemini ? <i className="fas fa-robot"></i> : message.username.charAt(0).toUpperCase()}
        </div>

        {/* Bubble Content */}
        <div className="flex flex-col">
          {!message.isMe && (
            <span className="text-[10px] font-bold text-slate-500 ml-1 mb-1 uppercase tracking-tighter">
              {message.username}
            </span>
          )}
          
          <div className={`relative px-4 py-2.5 rounded-2xl text-sm shadow-sm
            ${message.isMe 
              ? 'bg-indigo-600 text-white rounded-tr-none' 
              : isGemini 
                ? 'bg-emerald-950/40 border border-emerald-500/30 text-emerald-100 rounded-tl-none'
                : 'bg-slate-800 text-slate-200 rounded-tl-none'}`}
          >
            {message.text}
            <div className={`mt-1 text-[9px] opacity-40 text-right ${message.isMe ? 'text-indigo-100' : 'text-slate-400'}`}>
              {time}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MessageItem;
