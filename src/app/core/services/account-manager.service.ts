import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { AccountManagersResponse } from '../../shared/models/account-manager.model';

@Injectable({
  providedIn: 'root'
})
export class AccountManagerService {
  private apiUrl = 'http://localhost:8000/api/v1/account-managers/';

  constructor(private http: HttpClient) { }

  getAccountManagers(): Observable<AccountManagersResponse> {
    return this.http.get<AccountManagersResponse>(this.apiUrl);
  }
}
