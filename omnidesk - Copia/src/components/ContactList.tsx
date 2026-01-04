import React from 'react';
import { Ticket } from '../types';
import { formatDistanceToNow } from 'date-fns';
import { ptBR } from 'date-fns/locale';
import clsx from 'clsx';
import { useNavigate, useParams } from 'react-router-dom';

interface ContactListProps {
  tickets: Ticket[];
  onSelectTicket: (id: string) => void;
  activeTicketId: string | null;
}

export const ContactList = ({ tickets, onSelectTicket, activeTicketId }: ContactListProps) => {
  return (
    <div className="flex flex-col h-full bg-slate-900/30 border-r border-slate-800/50 w-80 lg:w-96">
      <div className="p-4 border-b border-slate-800/50">
        <h2 className="text-lg font-semibold text-slate-200">Mensagens</h2>
        <div className="mt-2 flex gap-2">
            <span className="text-xs font-medium text-slate-400 bg-slate-800 px-2 py-1 rounded-full">Tudo</span>
            <span className="text-xs font-medium text-indigo-400 bg-indigo-500/10 px-2 py-1 rounded-full">Não lidas</span>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto">
        {tickets.map((ticket) => (
          <div
            key={ticket.id}
            onClick={() => onSelectTicket(ticket.id)}
            className={clsx(
              "p-4 border-b border-slate-800/30 cursor-pointer hover:bg-slate-800/40 transition-colors relative group",
              activeTicketId === ticket.id && "bg-slate-800/60 border-l-2 border-l-indigo-500"
            )}
          >
             <div className="flex justify-between items-start mb-1">
                <div className="flex items-center gap-2">
                    <span className="font-semibold text-sm text-slate-200 truncate max-w-[140px]">{ticket.clientName}</span>
                    <span className={clsx(
                        "text-[10px] px-1 py-0.5 rounded font-bold",
                         ticket.sector === 'Civil' && "bg-blue-500/10 text-blue-400",
                         ticket.sector === 'Criminal' && "bg-red-500/10 text-red-400",
                         ticket.sector === 'Trabalhista' && "bg-emerald-500/10 text-emerald-400",
                         ticket.sector === 'Financeiro' && "bg-amber-500/10 text-amber-400",
                    )}>{ticket.sector.substring(0, 3).toUpperCase()}</span>
                </div>
                <span className="text-[10px] text-slate-500 whitespace-nowrap">
                    {formatDistanceToNow(new Date(ticket.lastMessageAt), { locale: ptBR, addSuffix: false }).replace('cerca de ', '')}
                </span>
             </div>
             
             <p className={clsx(
                 "text-xs line-clamp-2",
                 ticket.unreadCount > 0 ? "text-slate-300 font-medium" : "text-slate-500"
             )}>
                 {ticket.lastMessage}
             </p>

            {ticket.unreadCount > 0 && (
                <div className="absolute right-4 top-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-indigo-500 shadow-[0_0_8px_rgba(99,102,241,0.6)]"></div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};
