import React, { useEffect, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ContactList } from '../components/ContactList';
import { MessageBubble } from '../components/MessageBubble';
import { ChatInput } from '../components/ChatInput';
import { useTicketStore } from '../store/useTicketStore';
import { Message, TicketStage } from '../types';
import { CheckCircle2, ChevronDown, MoreHorizontal } from 'lucide-react';

export const ChatPage = () => {
  const { ticketId } = useParams();
  const navigate = useNavigate();
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const { tickets, messages, activeTicketId, setActiveTicket, addMessage, updateTicketStage } = useTicketStore();
  
  // Sort tickets by last message date desc
  const sortedTickets = [...tickets].sort((a, b) => 
    new Date(b.lastMessageAt).getTime() - new Date(a.lastMessageAt).getTime()
  );

  const activeTicket = tickets.find(t => t.id === ticketId);
  const currentMessages = ticketId ? (messages[ticketId] || []) : [];

  useEffect(() => {
      if (ticketId) {
          setActiveTicket(ticketId);
      }
  }, [ticketId, setActiveTicket]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [currentMessages, ticketId]);

  const handleSendMessage = (content: string, isInternal: boolean) => {
    if (!activeTicket) return;

    const newMessage: Message = {
        id: Math.random().toString(36).substr(2, 9),
        ticketId: activeTicket.id,
        content,
        sender: 'agent',
        type: isInternal ? 'internal_note' : 'text',
        timestamp: new Date().toISOString()
    };

    addMessage(newMessage);

    // Simulate Bot Response if "Iara" is mentioned and it's not internal
    if (!isInternal && content.toLowerCase().includes('iara')) {
        setTimeout(() => {
            const botMessage: Message = {
                id: Math.random().toString(36).substr(2, 9),
                ticketId: activeTicket.id,
                content: "Entendido. Estou processando sua solicitação e já retorno com mais informações.",
                sender: 'bot',
                type: 'text',
                timestamp: new Date().toISOString()
            };
            addMessage(botMessage);
        }, 2000);
    }
  };

  const handleResolve = () => {
      if (activeTicket) {
          updateTicketStage(activeTicket.id, 'finalizado');
      }
  };

  return (
    <div className="flex h-full">
      {/* Contact List (Left Panel) */}
      <div className="hidden lg:block h-full">
         <ContactList 
            tickets={sortedTickets} 
            activeTicketId={ticketId || null} 
            onSelectTicket={(id) => navigate(`/chat/${id}`)}
         />
      </div>

      {/* Main Chat Area */}
      <div className="flex-1 flex flex-col h-full bg-slate-950 relative">
         {!activeTicket ? (
             <div className="flex-1 flex flex-col items-center justify-center text-slate-500">
                 <div className="w-16 h-16 bg-slate-900 rounded-2xl flex items-center justify-center mb-4">
                     <MoreHorizontal size={32} />
                 </div>
                 <p>Selecione uma conversa para começar</p>
             </div>
         ) : (
             <>
                {/* Chat Header */}
                <div className="h-16 px-6 border-b border-slate-800/50 flex items-center justify-between bg-slate-950/80 backdrop-blur z-10">
                    <div className="flex items-center gap-3">
                        <img 
                            src={activeTicket.clientAvatar} 
                            alt={activeTicket.clientName} 
                            className="w-10 h-10 rounded-full border border-slate-700"
                        />
                        <div>
                            <h2 className="font-semibold text-slate-200">{activeTicket.clientName}</h2>
                            <div className="flex items-center gap-2">
                                <span className="text-xs text-slate-400">Setor:</span>
                                <span className="text-xs font-medium text-indigo-400 flex items-center gap-1 cursor-pointer hover:text-indigo-300">
                                    {activeTicket.sector} <ChevronDown size={10} />
                                </span>
                            </div>
                        </div>
                    </div>

                    <div className="flex items-center gap-3">
                        <button 
                            onClick={handleResolve}
                            className="flex items-center gap-2 px-4 py-2 bg-emerald-500/10 text-emerald-400 hover:bg-emerald-500/20 border border-emerald-500/20 rounded-lg text-sm font-medium transition-colors"
                        >
                            <CheckCircle2 size={16} />
                            <span className="hidden sm:inline">Resolver</span>
                        </button>
                        <button className="p-2 text-slate-400 hover:bg-slate-800 rounded-lg">
                            <MoreHorizontal size={20} />
                        </button>
                    </div>
                </div>

                {/* Messages Area */}
                <div className="flex-1 overflow-y-auto p-6 scrollbar-hide">
                    {currentMessages.length === 0 ? (
                        <div className="text-center mt-10 text-slate-500 text-sm">
                            Nenhuma mensagem ainda.
                        </div>
                    ) : (
                        currentMessages.map((msg) => (
                            <MessageBubble key={msg.id} message={msg} />
                        ))
                    )}
                    <div ref={messagesEndRef} />
                </div>

                {/* Input Area */}
                <ChatInput onSendMessage={handleSendMessage} />
             </>
         )}
      </div>
    </div>
  );
};
