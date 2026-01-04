import { Ticket, Message } from '../types';
import { v4 as uuidv4 } from 'uuid'; // We might need uuid, but for now I'll use simple random strings or timestamps in generation

// Mock Data Generators for Brazilian Legal Context

const firstNames = ['Ana', 'Carlos', 'João', 'Maria', 'Pedro', 'Sofia', 'Lucas', 'Beatriz', 'Mariana', 'Roberto'];
const lastNames = ['Silva', 'Santos', 'Oliveira', 'Souza', 'Rodrigues', 'Ferreira', 'Almeida', 'Pereira', 'Lima', 'Gomes'];

const sectors: ('Civil' | 'Criminal' | 'Trabalhista' | 'Financeiro')[] = ['Civil', 'Criminal', 'Trabalhista'];
const stages: ('triagem' | 'documentos' | 'analise' | 'audiencia' | 'finalizado')[] = ['triagem', 'documentos', 'analise', 'audiencia'];

const initialMessages = [
  "Bom dia, gostaria de saber sobre o andamento do meu processo.",
  "Enviei os documentos solicitados.",
  "Preciso marcar uma reunião urgente.",
  "Qual o valor dos honorários?",
  "O juiz já deu a sentença?",
];

const generateId = () => Math.random().toString(36).substr(2, 9);

export const generateMockTickets = (count: number): Ticket[] => {
  return Array.from({ length: count }).map((_, i) => {
    const firstName = firstNames[Math.floor(Math.random() * firstNames.length)];
    const lastName = lastNames[Math.floor(Math.random() * lastNames.length)];
    const sector = sectors[Math.floor(Math.random() * sectors.length)];
    
    return {
      id: generateId(),
      clientName: `${firstName} ${lastName}`,
      clientAvatar: `https://ui-avatars.com/api/?name=${firstName}+${lastName}&background=random`,
      status: 'open',
      stage: stages[Math.floor(Math.random() * stages.length)],
      sector: sector,
      unreadCount: Math.floor(Math.random() * 3),
      lastMessage: initialMessages[Math.floor(Math.random() * initialMessages.length)],
      lastMessageAt: new Date(Date.now() - Math.floor(Math.random() * 10000000)).toISOString(),
      caseValue: Math.floor(Math.random() * 50000) + 5000,
      priority: Math.random() > 0.7 ? 'high' : 'medium',
      tags: [sector, 'Novo Cliente'],
    };
  });
};

export const generateMockMessages = (ticketId: string): Message[] => {
  return [
    {
      id: generateId(),
      ticketId,
      content: "Olá, bem-vindo ao OmniDesk Law. Sou a Iara, sua assistente virtual. Como posso ajudar hoje?",
      sender: 'bot',
      type: 'text',
      timestamp: new Date(Date.now() - 1000 * 60 * 60 * 24).toISOString(),
    },
    {
      id: generateId(),
      ticketId,
      content: "Gostaria de saber como funciona para entrar com uma ação trabalhista.",
      sender: 'client',
      type: 'text',
      timestamp: new Date(Date.now() - 1000 * 60 * 60 * 23).toISOString(),
    },
    {
      id: generateId(),
      ticketId,
      content: "Claro, posso ajudar com isso. Poderia me dar mais detalhes sobre o ocorrido?",
      sender: 'agent',
      type: 'text',
      timestamp: new Date(Date.now() - 1000 * 60 * 60 * 22).toISOString(),
    },
    {
      id: generateId(),
      ticketId,
      content: "Cliente menciona demissão sem justa causa. Verificar tempo de casa.",
      sender: 'agent',
      type: 'internal_note',
      timestamp: new Date(Date.now() - 1000 * 60 * 60 * 21).toISOString(),
    }
  ];
};
