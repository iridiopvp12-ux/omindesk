import React, { useState } from 'react';
import { Send, Image, Mic, Lock, Globe } from 'lucide-react';
import clsx from 'clsx';

interface ChatInputProps {
  onSendMessage: (content: string, isInternal: boolean) => void;
}

export const ChatInput = ({ onSendMessage }: ChatInputProps) => {
  const [content, setContent] = useState('');
  const [isInternal, setIsInternal] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (content.trim()) {
      onSendMessage(content, isInternal);
      setContent('');
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
        e.preventDefault();
        handleSubmit(e as any);
    }
  };

  return (
    <div className="p-4 bg-slate-950/50 backdrop-blur-md border-t border-slate-800/50">
      <form onSubmit={handleSubmit} className="flex flex-col gap-3">
        {/* Toolbar */}
        <div className="flex items-center justify-between">
           <div className="flex items-center gap-2 bg-slate-900/50 rounded-lg p-1 border border-slate-800/50">
               <button
                  type="button"
                  onClick={() => setIsInternal(false)}
                  className={clsx(
                      "px-3 py-1.5 rounded-md text-xs font-medium flex items-center gap-2 transition-all",
                      !isInternal ? "bg-indigo-600 text-white shadow-lg shadow-indigo-500/20" : "text-slate-400 hover:text-slate-200"
                  )}
               >
                   <Globe size={12} />
                   Public Reply
               </button>
               <button
                  type="button"
                  onClick={() => setIsInternal(true)}
                  className={clsx(
                      "px-3 py-1.5 rounded-md text-xs font-medium flex items-center gap-2 transition-all",
                      isInternal ? "bg-amber-500 text-slate-950 shadow-lg shadow-amber-500/20" : "text-slate-400 hover:text-slate-200"
                  )}
               >
                   <Lock size={12} />
                   Internal Note
               </button>
           </div>
           
           <div className="flex items-center gap-2 text-slate-400">
               <button type="button" className="p-2 hover:bg-slate-800 rounded-full transition-colors"><Image size={18} /></button>
               <button type="button" className="p-2 hover:bg-slate-800 rounded-full transition-colors"><Mic size={18} /></button>
           </div>
        </div>

        {/* Input Area */}
        <div className={clsx(
            "relative rounded-xl border transition-all duration-300 focus-within:ring-1",
            isInternal 
                ? "bg-amber-950/10 border-amber-500/30 focus-within:border-amber-500/50 focus-within:ring-amber-500/20" 
                : "bg-slate-900 border-slate-700/50 focus-within:border-indigo-500/50 focus-within:ring-indigo-500/20"
        )}>
            <textarea
                value={content}
                onChange={(e) => setContent(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder={isInternal ? "Add an internal note visible only to your team..." : "Type your message here..."}
                className="w-full bg-transparent p-4 min-h-[80px] text-sm text-slate-200 focus:outline-none resize-none placeholder:text-slate-600"
            />
            <button 
                type="submit"
                disabled={!content.trim()}
                className={clsx(
                    "absolute bottom-3 right-3 p-2 rounded-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed",
                    isInternal ? "bg-amber-500 text-slate-950 hover:bg-amber-400" : "bg-indigo-600 text-white hover:bg-indigo-500"
                )}
            >
                <Send size={16} />
            </button>
        </div>
      </form>
    </div>
  );
};
