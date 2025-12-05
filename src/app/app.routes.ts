import { Routes } from '@angular/router';
import { CustomersListComponent } from './features/customers/customers-list/customers-list.component';
import { CustomerCreateComponent } from './features/customers/customer-create/customer-create.component';
import { LeadsListComponent } from './features/leads/leads-list/leads-list.component';
import { LeadCreateComponent } from './features/leads/lead-create/lead-create.component';
import { LoginComponent } from './features/auth/login/login.component';
import { authGuard } from './core/guards/auth.guard';

export const routes: Routes = [
  { path: 'login', component: LoginComponent },
  { path: '', redirectTo: '/customers', pathMatch: 'full' },
  { 
    path: 'customers', 
    component: CustomersListComponent,
    canActivate: [authGuard]
  },
  { 
    path: 'customers/create', 
    component: CustomerCreateComponent,
    canActivate: [authGuard]
  },
  { 
    path: 'leads', 
    component: LeadsListComponent,
    canActivate: [authGuard]
  },
  { 
    path: 'leads/create', 
    component: LeadCreateComponent,
    canActivate: [authGuard]
  }
];
