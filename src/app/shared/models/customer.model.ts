import { AccountManager } from './account-manager.model';
import { CustomerType, Sector, ImportanceLevel } from '../enums/customer.enums';

// Base Customer interface (backward compatible)
export interface Customer {
  id: number;
  first_name: string;
  last_name: string;
  email: string;
  nat_id: string;
  father_name: string;
  birth_date: string;
  account_manager?: AccountManager;
}

// Extended Individual Customer interface
export interface IndividualCustomer {
  id: number;
  customer_type: CustomerType;
  first_name: string;
  last_name: string;
  email: string;
  phone?: string;
  address?: string;
  city?: string;
  country?: string;
  nat_id: string;
  father_name?: string;
  birth_date: string;
  sector?: Sector;
  importance_level?: ImportanceLevel;
  is_active: boolean;
  created_at: string;
  updated_at?: string;
  account_manager?: AccountManager;
}

// Corporate Customer interface
export interface CorporateCustomer {
  id: number;
  customer_type: CustomerType;
  company_name: string;
  tax_number: string;
  email: string;
  phone?: string;
  address?: string;
  city?: string;
  country?: string;
  sector?: Sector;
  importance_level?: ImportanceLevel;
  employee_count?: number;
  annual_revenue?: number;
  contact_person?: string;
  is_active: boolean;
  created_at: string;
  updated_at?: string;
  account_manager?: AccountManager;
}

// Create DTOs
export interface CustomerCreate {
  first_name: string;
  last_name: string;
  email: string;
  password: string;
  nat_id: string;
  father_name: string;
  birth_date: string;
  account_manager_id: number;
}

export interface IndividualCustomerCreate {
  first_name: string;
  last_name: string;
  email: string;
  password: string;
  phone?: string;
  address?: string;
  city?: string;
  country?: string;
  nat_id: string;
  father_name?: string;
  birth_date: string;
  sector?: Sector;
  importance_level?: ImportanceLevel;
  account_manager_id?: number;
}

export interface CorporateCustomerCreate {
  company_name: string;
  tax_number: string;
  email: string;
  phone?: string;
  address?: string;
  city?: string;
  country?: string;
  sector?: Sector;
  importance_level?: ImportanceLevel;
  employee_count?: number;
  annual_revenue?: number;
  contact_person?: string;
  account_manager_id?: number;
}

// Update DTOs
export interface IndividualCustomerUpdate {
  first_name?: string;
  last_name?: string;
  email?: string;
  phone?: string;
  address?: string;
  city?: string;
  country?: string;
  nat_id?: string;
  father_name?: string;
  birth_date?: string;
  sector?: Sector;
  importance_level?: ImportanceLevel;
  is_active?: boolean;
  account_manager_id?: number;
}

export interface CorporateCustomerUpdate {
  company_name?: string;
  tax_number?: string;
  email?: string;
  phone?: string;
  address?: string;
  city?: string;
  country?: string;
  sector?: Sector;
  importance_level?: ImportanceLevel;
  employee_count?: number;
  annual_revenue?: number;
  contact_person?: string;
  is_active?: boolean;
  account_manager_id?: number;
}

// Response types
export interface CustomersResponse {
  success: boolean;
  message: string;
  data: {
    total: number;
    customers: Customer[];
  };
}

export interface IndividualCustomersResponse {
  success: boolean;
  message: string;
  data: IndividualCustomer[];
}

export interface CorporateCustomersResponse {
  success: boolean;
  message: string;
  data: CorporateCustomer[];
}

export interface CustomerCreateResponse {
  success: boolean;
  message: string;
  data: Customer;
}

export interface IndividualCustomerResponse {
  success: boolean;
  message: string;
  data: IndividualCustomer;
}

export interface CorporateCustomerResponse {
  success: boolean;
  message: string;
  data: CorporateCustomer;
}
