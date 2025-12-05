import { LeadSource, LeadStatus, LeadScore } from '../enums/lead.enums';

export interface Lead {
  id: number;
  first_name: string;
  last_name: string;
  full_name: string;
  email: string;
  phone?: string;
  company_name?: string;
  job_title?: string;
  source: LeadSource;
  status: LeadStatus;
  description?: string;
  first_contact_date: string;
  score: number;
  score_category: LeadScore;
  owner_id?: number;
  owner?: {
    id: number;
    first_name: string;
    last_name: string;
    full_name: string;
  };
  converted_customer_id?: number;
  converted_date?: string;
  created_at: string;
  updated_at?: string;
}

export interface LeadCreate {
  first_name: string;
  last_name: string;
  email: string;
  phone?: string;
  company_name?: string;
  job_title?: string;
  source: LeadSource;
  description?: string;
  first_contact_date: string;
  owner_id?: number;
}

export interface LeadUpdate {
  first_name?: string;
  last_name?: string;
  email?: string;
  phone?: string;
  company_name?: string;
  job_title?: string;
  source?: LeadSource;
  status?: LeadStatus;
  description?: string;
  first_contact_date?: string;
  score?: number;
  owner_id?: number;
}

export interface LeadConvertRequest {
  customer_type: 'individual' | 'corporate';
  account_manager_id?: number;
  
  // Individual customer fields
  nat_id?: string;
  father_name?: string;
  birth_date?: string;
  
  // Corporate customer fields
  tax_number?: string;
  employee_count?: number;
  annual_revenue?: number;
  contact_person?: string;
}

export interface LeadConvertResponse {
  lead_id: number;
  customer_id: number;
  customer_type: string;
  converted_date: string;
}

export interface AssignOwnerRequest {
  owner_id: number;
}

// Response Types
export interface LeadResponse {
  success: boolean;
  message: string;
  data: Lead;
}

export interface LeadsResponse {
  success: boolean;
  message?: string;
  total: number;
  data: Lead[];
}

export interface LeadConvertSuccessResponse {
  success: boolean;
  message: string;
  data: LeadConvertResponse;
}

export interface LeadDeleteResponse {
  success: boolean;
  message: string;
}
