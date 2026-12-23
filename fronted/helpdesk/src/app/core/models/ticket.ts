export type TicketStatus = 'OPEN' | 'IN_PROGRESS' | 'RESOLVED' | 'CLOSED';
export type TicketPriority = 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL';

export interface UserSummary {
  id: string;
  full_name: string;
  email: string;
}

export interface Ticket {
  id: string;
  title: string;
  description: string;
  status: TicketStatus;
  priority: TicketPriority;
  category_id: number;
  client_id: string;
  technician_id: string | null;
  created_at: string;
  resolved_at: string | null;
  closed_at: string | null;
  categories: { id: number; name: string };
  users_tickets_client_idTousers: UserSummary;
  users_tickets_technician_idTousers: UserSummary | null;
}

export interface TicketHistoryEntry {
  id: string;
  previous_status: TicketStatus | null;
  new_status: TicketStatus;
  note: string | null;
  created_at: string;
  users: { id: string; full_name: string };
}

export interface Pagination {
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

export interface TicketFilters {
  page?: number;
  limit?: number;
  status?: TicketStatus;
  priority?: TicketPriority;
  category_id?: number;
}

export interface PaginatedResponse<T> {
  success: boolean;
  message: string;
  data: T[];
  pagination: Pagination;
}

export interface TicketDetail extends Ticket {
  ticket_history: TicketHistoryEntry[];
}

export interface TicketComment {
  id: string;
  ticket_id: string;
  user_id: string;
  message: string;
  created_at: string;
  users: UserSummary;
}

export interface TicketDetail extends Ticket {
  ticket_history: TicketHistoryEntry[];
  comments: TicketComment[];
}