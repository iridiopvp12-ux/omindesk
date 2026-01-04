import React from 'react';
import { Message } from '../types';
import { format } from 'date-fns';
import { ptBR } from 'date-fns/locale';
import clsx from 'clsx';
import { Bot, Lock, ShieldCheck } from 'lucide-react';

interface MessageBubbleProps {
  message: Message;
}

export const MessageBubble = ({ message }: MessageBubbleProps) => {
  const isClient = message.sender === 'client';
  const isAgent = message.sender === 'agent';
  const isBot = message.sender === 'bot';
  const isInternal = message.type === 'internal_note';

  if (isInternal) {
    return (
      <div className="flex flex-col items-center w-full my-4 px-8">
        <div className="bg-amber-500/10 border border-amber-500/20 text-amber-200 rounded-lg p-3 text-sm flex items-start gap-3 max-w-2xl w-full">
            <Lock size={16} className="mt-0.5 text-amber-500 shrink-0" />
            <div className="flex-1">
                <span className="font-bold text-xs uppercase tracking-wider text-amber-500 block mb-1">Nota Interna</span>
                {message.content}
            </div>
            <span className="text-[10px] text-amber-500/60 self-end">
                {format(new Date(message.timestamp), "HH:mm")}
            </span>
        </div>
      </div>
    );
  }

  return (
    <div className={clsx(
      "flex w-full mb-4",
      isClient ? "justify-start" : "justify-end"
    )}>
      <div className={clsx(
        "max-w-[80%] lg:max-w-[60%] rounded-2xl px-4 py-3 relative shadow-md",
        isClient && "bg-slate-800 text-slate-200 rounded-tl-none",
        isAgent && "bg-indigo-600 text-white rounded-tr-none",
        isBot && "bg-slate-900 border border-purple-500/30 text-slate-200 rounded-tr-none shadow-[0_0_15px_rgba(168,85,247,0.15)]"
      )}>
        {/* Bot Indicator */}
        {isBot && (
            <div className="absolute -top-3 -right-2 bg-purple-600 rounded-full p-1 border-2 border-slate-950 shadow-sm">
                <Bot size={12} className="text-white" />
            </div>
        )}
        
        {/* Content */}
        <p className="text-sm whitespace-pre-wrap leading-relaxed">
            {message.content}
        </p>

        {/* Metadata */}
        <div className={clsx(
            "flex items-center gap-1 mt-1 text-[10px]",
            isClient ? "text-slate-500 justify-start" : "text-indigo-200 justify-end",
            isBot && "!text-purple-400/70"
        )}>
             <span>{format(new Date(message.timestamp), "HH:mm")}</span>
             {isAgent && <ShieldCheck size={10} />}
             {isBot && <span className="uppercase font-bold tracking-wider ml-1">Iara AI</span>}
        </div>
      </div>
    </div>
  );
};
