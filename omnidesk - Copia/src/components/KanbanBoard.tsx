import React from 'react';
import { DndContext, DragEndEvent, DragOverlay, useSensor, useSensors, PointerSensor, defaultDropAnimationSideEffects } from '@dnd-kit/core';
import { KanbanColumn } from '../components/KanbanColumn';
import { KanbanCard } from '../components/KanbanCard';
import { useTicketStore } from '../store/useTicketStore';
import { TicketStage, Ticket } from '../types';
import { createPortal } from 'react-dom';

const COLUMNS: { id: TicketStage; title: string }[] = [
  { id: 'triagem', title: 'Triagem / Novos' },
  { id: 'documentos', title: 'Aguardando Docs' },
  { id: 'analise', title: 'Em Análise' },
  { id: 'audiencia', title: 'Audiência Marcada' },
  { id: 'finalizado', title: 'Finalizado' },
];

const dropAnimation = {
  sideEffects: defaultDropAnimationSideEffects({
    styles: {
      active: {
        opacity: '0.5',
      },
    },
  }),
};

export const KanbanBoard = () => {
  const tickets = useTicketStore((state) => state.tickets);
  const updateTicketStage = useTicketStore((state) => state.updateTicketStage);
  const [activeDragItem, setActiveDragItem] = React.useState<Ticket | null>(null);

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 5,
      },
    })
  );

  const handleDragStart = (event: any) => {
    setActiveDragItem(event.active.data.current.ticket);
  };

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    setActiveDragItem(null);

    if (over && active.id !== over.id) {
      // If dropped over a column (which is a droppable container)
      const ticketId = active.id as string;
      const newStage = over.id as TicketStage;
      
      // Basic check if it's a valid column id
      if (COLUMNS.some(col => col.id === newStage)) {
         updateTicketStage(ticketId, newStage);
      }
    }
  };

  return (
    <DndContext 
        sensors={sensors} 
        onDragStart={handleDragStart} 
        onDragEnd={handleDragEnd}
    >
      <div className="h-full flex gap-6 overflow-x-auto p-8 pb-4">
        {COLUMNS.map((col) => {
          const columnTickets = tickets.filter(t => t.stage === col.id);
          return (
            <KanbanColumn 
              key={col.id} 
              id={col.id} 
              title={col.title} 
              tickets={columnTickets}
              count={columnTickets.length}
            />
          );
        })}
      </div>
      
      {createPortal(
        <DragOverlay dropAnimation={dropAnimation}>
          {activeDragItem ? <KanbanCard ticket={activeDragItem} /> : null}
        </DragOverlay>,
        document.body
      )}
    </DndContext>
  );
};
