import { TicketPriority, TicketStatus } from './ticket';

export interface DashboardStats {
  total: number;
  unassigned: number;
  byStatus: Record<TicketStatus, number>;
  byPriority: Record<TicketPriority, number>;
  byCategory: { id: number; name: string; total: number }[];
  technicianWorkload: { id: string; full_name: string; active_tickets: number }[];
}
