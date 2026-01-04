export type TicketStatus = 'open' | 'pending' | 'closed';
export type TicketStage = 'triagem' | 'documentos' | 'analise' | 'audiencia' | 'finalizado';
export type Sector = 'Civil' | 'Criminal' | 'Trabalhista' | 'Financeiro';

export interface User {
  id: string;
  name: string;
  avatar?: string;
  role: 'agent' | 'admin';
}

export interface Message {
  id: string;
  ticketId: string;
  content: string;
  sender: 'client' | 'agent' | 'system' | 'bot';
  type: 'text' | 'image' | 'audio' | 'internal_note';
  timestamp: string; // ISO string
}

export interface Ticket {
  id: string;
  clientName: string;
  clientAvatar?: string;
  status: TicketStatus;
  stage: TicketStage;
  sector: Sector;
  unreadCount: number;
  lastMessage: string;
  lastMessageAt: string; // ISO string
  assignedAgentId?: string;
  caseValue?: number;
  priority?: 'low' | 'medium' | 'high' | 'urgent';
  tags?: string[];
}

export interface AISettings {
  creativity: number;
  responseDelay: number;
  contextGuidelines: string;
  humanHandoff: boolean;
}
