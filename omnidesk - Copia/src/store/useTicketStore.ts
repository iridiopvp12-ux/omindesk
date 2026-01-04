import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { Ticket, Message, AISettings, TicketStage } from '../types';
import { generateMockTickets, generateMockMessages } from '../utils/mockData';

interface TicketState {
  tickets: Ticket[];
  messages: Record<string, Message[]>; // ticketId -> Message[]
  activeTicketId: string | null;
  aiSettings: AISettings;
  
  // Actions
  setActiveTicket: (id: string | null) => void;
  updateTicketStage: (ticketId: string, stage: TicketStage) => void;
  addMessage: (message: Message) => void;
  updateAISettings: (settings: Partial<AISettings>) => void;
  initializeMockData: () => void;
}

export const useTicketStore = create<TicketState>()(
  persist(
    (set, get) => ({
      tickets: [],
      messages: {},
      activeTicketId: null,
      aiSettings: {
        creativity: 0.5,
        responseDelay: 1000,
        contextGuidelines: 'Você é um assistente jurídico profissional e cortês. Responda de forma clara e objetiva.',
        humanHandoff: true,
      },

      setActiveTicket: (id) => set({ activeTicketId: id }),

      updateTicketStage: (ticketId, stage) => 
        set((state) => ({
          tickets: state.tickets.map((t) => 
            t.id === ticketId ? { ...t, stage } : t
          ),
        })),

      addMessage: (message) => 
        set((state) => {
          const ticketMessages = state.messages[message.ticketId] || [];
          // Update ticket last message
          const updatedTickets = state.tickets.map(t => {
            if (t.id === message.ticketId) {
              return {
                 ...t, 
                 lastMessage: message.content.substring(0, 50) + (message.content.length > 50 ? '...' : ''),
                 lastMessageAt: message.timestamp
              };
            }
            return t;
          });

          return {
            messages: {
              ...state.messages,
              [message.ticketId]: [...ticketMessages, message],
            },
            tickets: updatedTickets
          };
        }),

      updateAISettings: (settings) =>
        set((state) => ({
          aiSettings: { ...state.aiSettings, ...settings },
        })),

      initializeMockData: () => {
        const currentTickets = get().tickets;
        if (currentTickets.length === 0) {
          const tickets = generateMockTickets(10);
          const messages: Record<string, Message[]> = {};
          
          tickets.forEach(t => {
            messages[t.id] = generateMockMessages(t.id);
          });

          set({ tickets, messages });
        }
      },
    }),
    {
      name: 'omnidesk-storage',
    }
  )
);
