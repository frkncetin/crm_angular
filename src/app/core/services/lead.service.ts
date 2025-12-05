import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import {
  Lead,
  LeadCreate,
  LeadUpdate,
  LeadConvertRequest,
  LeadResponse,
  LeadsResponse,
  LeadConvertSuccessResponse,
  LeadDeleteResponse,
  AssignOwnerRequest
} from '../../shared/models/lead.model';
import { LeadSource, LeadStatus, LeadScore } from '../../shared/enums/lead.enums';

@Injectable({
  providedIn: 'root'
})
export class LeadService {
  private apiUrl = `${environment.apiUrl}/leads`;

  constructor(private http: HttpClient) {}

  // CRUD Operations
  getLeads(filters?: {
    status?: LeadStatus;
    source?: LeadSource;
    score_category?: LeadScore;
  }): Observable<LeadsResponse> {
    let params = new HttpParams();
    
    if (filters) {
      if (filters.status) {
        params = params.set('status', filters.status);
      }
      if (filters.source) {
        params = params.set('source', filters.source);
      }
      if (filters.score_category) {
        params = params.set('score_category', filters.score_category);
      }
    }

    return this.http.get<LeadsResponse>(this.apiUrl, { params });
  }

  getLeadById(id: number): Observable<LeadResponse> {
    return this.http.get<LeadResponse>(`${this.apiUrl}/${id}`);
  }

  createLead(lead: LeadCreate): Observable<LeadResponse> {
    return this.http.post<LeadResponse>(this.apiUrl, lead);
  }

  updateLead(id: number, lead: LeadUpdate): Observable<LeadResponse> {
    return this.http.put<LeadResponse>(`${this.apiUrl}/${id}`, lead);
  }

  deleteLead(id: number): Observable<LeadDeleteResponse> {
    return this.http.delete<LeadDeleteResponse>(`${this.apiUrl}/${id}`);
  }

  // Filter Operations
  getUnassignedLeads(): Observable<LeadsResponse> {
    return this.http.get<LeadsResponse>(`${this.apiUrl}/unassigned`);
  }

  getLeadsByOwner(ownerId: number): Observable<LeadsResponse> {
    return this.http.get<LeadsResponse>(`${this.apiUrl}/owner/${ownerId}`);
  }

  // Lead Management Operations
  qualifyLead(id: number): Observable<LeadResponse> {
    return this.http.patch<LeadResponse>(`${this.apiUrl}/${id}/qualify`, {});
  }

  disqualifyLead(id: number): Observable<LeadResponse> {
    return this.http.patch<LeadResponse>(`${this.apiUrl}/${id}/disqualify`, {});
  }

  assignOwner(id: number, ownerId: number): Observable<LeadResponse> {
    const request: AssignOwnerRequest = { owner_id: ownerId };
    return this.http.patch<LeadResponse>(`${this.apiUrl}/${id}/assign-owner`, request);
  }

  // Conversion
  convertToCustomer(id: number, data: LeadConvertRequest): Observable<LeadConvertSuccessResponse> {
    return this.http.post<LeadConvertSuccessResponse>(`${this.apiUrl}/${id}/convert-to-customer`, data);
  }
}
