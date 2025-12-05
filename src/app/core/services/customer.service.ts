import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import {
  CustomersResponse,
  CustomerCreate,
  CustomerCreateResponse,
  IndividualCustomer,
  IndividualCustomerCreate,
  IndividualCustomerUpdate,
  IndividualCustomerResponse,
  IndividualCustomersResponse
} from '../../shared/models/customer.model';

@Injectable({
  providedIn: 'root'
})
export class CustomerService {
  private apiUrl = 'http://localhost:8000/api/v1/customers/';

  constructor(private http: HttpClient) { }

  // Legacy methods (backward compatible)
  getCustomers(): Observable<CustomersResponse> {
    return this.http.get<CustomersResponse>(this.apiUrl);
  }

  createCustomer(customer: CustomerCreate): Observable<CustomerCreateResponse> {
    return this.http.post<CustomerCreateResponse>(this.apiUrl, customer);
  }

  // New Individual Customer methods
  getIndividualCustomers(): Observable<IndividualCustomersResponse> {
    return this.http.get<IndividualCustomersResponse>(this.apiUrl);
  }

  getActiveIndividualCustomers(): Observable<IndividualCustomersResponse> {
    return this.http.get<IndividualCustomersResponse>(`${this.apiUrl}active`);
  }

  getIndividualCustomer(id: number): Observable<IndividualCustomerResponse> {
    return this.http.get<IndividualCustomerResponse>(`${this.apiUrl}${id}`);
  }

  getIndividualCustomerByNatId(natId: string): Observable<IndividualCustomerResponse> {
    return this.http.get<IndividualCustomerResponse>(`${this.apiUrl}nat-id/${natId}`);
  }

  createIndividualCustomer(customer: IndividualCustomerCreate): Observable<IndividualCustomerResponse> {
    return this.http.post<IndividualCustomerResponse>(this.apiUrl, customer);
  }

  updateIndividualCustomer(id: number, customer: IndividualCustomerUpdate): Observable<IndividualCustomerResponse> {
    return this.http.put<IndividualCustomerResponse>(`${this.apiUrl}${id}`, customer);
  }

  deleteIndividualCustomer(id: number): Observable<{ success: boolean; message: string }> {
    return this.http.delete<{ success: boolean; message: string }>(`${this.apiUrl}${id}`);
  }

  deactivateIndividualCustomer(id: number): Observable<IndividualCustomerResponse> {
    return this.http.patch<IndividualCustomerResponse>(`${this.apiUrl}${id}/deactivate`, {});
  }

  activateIndividualCustomer(id: number): Observable<IndividualCustomerResponse> {
    return this.http.patch<IndividualCustomerResponse>(`${this.apiUrl}${id}/activate`, {});
  }
}
