import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import {
  CustomerInteraction,
  CustomerInteractionCreate,
  CustomerInteractionUpdate,
  CustomerInteractionResponse,
  CustomerInteractionsResponse
} from '../../shared/models/interaction.model';
import { InteractionType } from '../../shared/enums/interaction.enums';

@Injectable({
  providedIn: 'root'
})
export class InteractionService {
  private apiUrl = 'http://localhost:8000/api/v1/interactions/';

  constructor(private http: HttpClient) { }

  // Get all interactions
  getInteractions(interactionType?: InteractionType): Observable<CustomerInteractionsResponse> {
    let params = new HttpParams();
    if (interactionType) {
      params = params.set('interaction_type', interactionType);
    }
    return this.http.get<CustomerInteractionsResponse>(this.apiUrl, { params });
  }

  // Get interactions by customer ID
  getInteractionsByCustomer(customerId: number): Observable<CustomerInteractionsResponse> {
    return this.http.get<CustomerInteractionsResponse>(`${this.apiUrl}customer/${customerId}`);
  }

  // Get interactions that require follow-up
  getFollowUpInteractions(): Observable<CustomerInteractionsResponse> {
    return this.http.get<CustomerInteractionsResponse>(`${this.apiUrl}followup`);
  }

  // Get interaction by ID
  getInteraction(id: number): Observable<CustomerInteractionResponse> {
    return this.http.get<CustomerInteractionResponse>(`${this.apiUrl}${id}`);
  }

  // Create new interaction
  createInteraction(interaction: CustomerInteractionCreate): Observable<CustomerInteractionResponse> {
    return this.http.post<CustomerInteractionResponse>(this.apiUrl, interaction);
  }

  // Update interaction
  updateInteraction(id: number, interaction: CustomerInteractionUpdate): Observable<CustomerInteractionResponse> {
    return this.http.put<CustomerInteractionResponse>(`${this.apiUrl}${id}`, interaction);
  }

  // Delete interaction
  deleteInteraction(id: number): Observable<{ success: boolean; message: string }> {
    return this.http.delete<{ success: boolean; message: string }>(`${this.apiUrl}${id}`);
  }
}
