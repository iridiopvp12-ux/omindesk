import React from 'react';
import { useDroppable } from '@dnd-kit/core';
import { Ticket } from '../types';
import { KanbanCard } from './KanbanCard';
import clsx from 'clsx';

interface KanbanColumnProps {
  id: string;
  title: string;
  tickets: Ticket[];
  count: number;
}

export const KanbanColumn = ({ id, title, tickets, count }: KanbanColumnProps) => {
  const { setNodeRef, isOver } = useDroppable({
    id: id,
  });

  return (
    <div className="flex flex-col h-full min-w-[280px] w-80">
      {/* Column Header */}
      <div className="flex items-center justify-between mb-4 px-2">
        <h3 className="font-semibold text-slate-300">{title}</h3>
        <span className="bg-slate-800 text-slate-400 text-xs px-2 py-1 rounded-md font-medium">
          {count}
        </span>
      </div>

      {/* Droppable Area */}
      <div 
        ref={setNodeRef}
        className={clsx(
          "flex-1 bg-slate-900/30 rounded-2xl p-3 border border-slate-800/50 transition-colors overflow-y-auto scrollbar-hide",
          isOver && "bg-slate-800/50 border-indigo-500/30 ring-1 ring-indigo-500/30"
        )}
      >
        {tickets.map((ticket) => (
          <KanbanCard key={ticket.id} ticket={ticket} />
        ))}
      </div>
    </div>
  );
};
