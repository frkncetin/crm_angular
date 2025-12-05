import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import {
  CorporateCustomer,
  CorporateCustomerCreate,
  CorporateCustomerUpdate,
  CorporateCustomerResponse,
  CorporateCustomersResponse
} from '../../shared/models/customer.model';

@Injectable({
  providedIn: 'root'
})
export class CorporateCustomerService {
  private apiUrl = 'http://localhost:8000/api/v1/corporate-customers/';

  constructor(private http: HttpClient) { }

  // Get all corporate customers
  getCorporateCustomers(): Observable<CorporateCustomersResponse> {
    return this.http.get<CorporateCustomersResponse>(this.apiUrl);
  }

  // Get only active corporate customers
  getActiveCorporateCustomers(): Observable<CorporateCustomersResponse> {
    return this.http.get<CorporateCustomersResponse>(`${this.apiUrl}active`);
  }

  // Get corporate customer by ID
  getCorporateCustomer(id: number): Observable<CorporateCustomerResponse> {
    return this.http.get<CorporateCustomerResponse>(`${this.apiUrl}${id}`);
  }

  // Get corporate customer by tax number
  getCorporateCustomerByTaxNumber(taxNumber: string): Observable<CorporateCustomerResponse> {
    return this.http.get<CorporateCustomerResponse>(`${this.apiUrl}tax-number/${taxNumber}`);
  }

  // Create new corporate customer
  createCorporateCustomer(customer: CorporateCustomerCreate): Observable<CorporateCustomerResponse> {
    return this.http.post<CorporateCustomerResponse>(this.apiUrl, customer);
  }

  // Update corporate customer
  updateCorporateCustomer(id: number, customer: CorporateCustomerUpdate): Observable<CorporateCustomerResponse> {
    return this.http.put<CorporateCustomerResponse>(`${this.apiUrl}${id}`, customer);
  }

  // Delete corporate customer
  deleteCorporateCustomer(id: number): Observable<{ success: boolean; message: string }> {
    return this.http.delete<{ success: boolean; message: string }>(`${this.apiUrl}${id}`);
  }

  // Deactivate corporate customer
  deactivateCorporateCustomer(id: number): Observable<CorporateCustomerResponse> {
    return this.http.patch<CorporateCustomerResponse>(`${this.apiUrl}${id}/deactivate`, {});
  }

  // Activate corporate customer
  activateCorporateCustomer(id: number): Observable<CorporateCustomerResponse> {
    return this.http.patch<CorporateCustomerResponse>(`${this.apiUrl}${id}/activate`, {});
  }
}
