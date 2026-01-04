import React from 'react';
import { useDraggable } from '@dnd-kit/core';
import { Ticket } from '../types';
import { Clock, MessageSquare, AlertCircle } from 'lucide-react';
import clsx from 'clsx';
import { useNavigate } from 'react-router-dom';
import { useTicketStore } from '../store/useTicketStore';
import { formatDistanceToNow } from 'date-fns';
import { ptBR } from 'date-fns/locale';

interface KanbanCardProps {
  ticket: Ticket;
}

export const KanbanCard = ({ ticket }: KanbanCardProps) => {
  const { attributes, listeners, setNodeRef, transform, isDragging } = useDraggable({
    id: ticket.id,
    data: { ticket },
  });

  const navigate = useNavigate();
  const setActiveTicket = useTicketStore(state => state.setActiveTicket);

  const style = transform ? {
    transform: `translate3d(${transform.x}px, ${transform.y}px, 0)`,
  } : undefined;

  const handleCardClick = () => {
    if (!isDragging) {
      setActiveTicket(ticket.id);
      navigate(`/chat/${ticket.id}`);
    }
  };

  const getWaitTimeColor = (dateString: string) => {
    const diff = Date.now() - new Date(dateString).getTime();
    const hours = diff / (1000 * 60 * 60);
    if (hours > 24) return 'text-red-400';
    if (hours > 4) return 'text-amber-400';
    return 'text-slate-400';
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      {...listeners}
      {...attributes}
      className={clsx(
        "glass-card p-4 rounded-xl cursor-grab active:cursor-grabbing mb-3 group relative select-none",
        isDragging && "opacity-50 ring-2 ring-indigo-500 rotate-2 z-50"
      )}
      onClick={handleCardClick}
    >
      {/* Priority Indicator */}
      {ticket.priority === 'high' && (
        <div className="absolute top-4 right-4 text-amber-500" title="High Priority">
          <AlertCircle size={16} />
        </div>
      )}

      {/* Header */}
      <div className="flex items-start gap-3 mb-3">
        <img 
          src={ticket.clientAvatar} 
          alt={ticket.clientName} 
          className="w-10 h-10 rounded-full border border-slate-700"
        />
        <div>
          <h4 className="font-semibold text-slate-200 text-sm">{ticket.clientName}</h4>
          <span className={clsx(
            "text-[10px] px-1.5 py-0.5 rounded uppercase font-bold tracking-wider",
            ticket.sector === 'Civil' && "bg-blue-500/10 text-blue-400",
            ticket.sector === 'Criminal' && "bg-red-500/10 text-red-400",
            ticket.sector === 'Trabalhista' && "bg-emerald-500/10 text-emerald-400",
            ticket.sector === 'Financeiro' && "bg-amber-500/10 text-amber-400",
          )}>
            {ticket.sector}
          </span>
        </div>
      </div>

      {/* Content Preview */}
      <p className="text-xs text-slate-400 line-clamp-2 mb-3">
        {ticket.lastMessage}
      </p>

      {/* Footer Info */}
      <div className="flex items-center justify-between text-xs border-t border-slate-700/50 pt-3 mt-2">
        <div className="flex items-center gap-1.5 font-medium text-slate-300">
           <span className="text-slate-500">Valor:</span>
           {ticket.caseValue ? `R$ ${(ticket.caseValue / 1000).toFixed(1)}k` : '-'}
        </div>
        
        <div className={clsx("flex items-center gap-1", getWaitTimeColor(ticket.lastMessageAt))}>
          <Clock size={12} />
          <span>
            {formatDistanceToNow(new Date(ticket.lastMessageAt), { locale: ptBR, addSuffix: false }).replace('cerca de ', '')}
          </span>
        </div>
      </div>
      
      {/* Unread Badge */}
      {ticket.unreadCount > 0 && (
        <div className="absolute -top-1 -right-1 w-5 h-5 bg-indigo-500 text-white text-[10px] font-bold flex items-center justify-center rounded-full border-2 border-slate-900 shadow-sm">
          {ticket.unreadCount}
        </div>
      )}
    </div>
  );
};
