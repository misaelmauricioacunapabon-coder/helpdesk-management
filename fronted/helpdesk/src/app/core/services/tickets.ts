import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { environment } from '../../../environments/environment';
import { ApiResponse } from '../models/user';
import { PaginatedResponse, Ticket, TicketComment, TicketDetail, TicketFilters, TicketStatus } from '../models/ticket';

@Injectable({ providedIn: 'root' })
export class Tickets {
  private http = inject(HttpClient);
  private url = `${environment.apiUrl}/tickets`;

  list(filters: TicketFilters) {
    let params = new HttpParams();
    for (const [key, value] of Object.entries(filters)) {
      if (value !== undefined && value !== '') params = params.set(key, String(value));
    }
    return this.http.get<PaginatedResponse<Ticket>>(this.url, { params });
  }

  getById(id: string) {
    return this.http.get<ApiResponse<TicketDetail>>(`${this.url}/${id}`);
  }

  create(input: { title: string; description: string; category_id: number }) {
  return this.http.post<ApiResponse<Ticket>>(this.url, input);
  }

  addComment(ticketId: string, message: string) {
  return this.http.post<ApiResponse<TicketComment>>(
    `${this.url}/${ticketId}/comments`,
    { message },
  );
}

  assign(id: string, technicianId: string | null) {
  return this.http.patch<ApiResponse<Ticket>>(`${this.url}/${id}/assign`, {
    technician_id: technicianId,
  });
}

changeStatus(id: string, status: TicketStatus, note?: string) {
  return this.http.patch<ApiResponse<Ticket>>(`${this.url}/${id}/status`, {
    status,
    note: note || undefined,
  });
}

}