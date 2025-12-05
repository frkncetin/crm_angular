import { AccountManager } from './account-manager.model';
import { InteractionType } from '../enums/interaction.enums';

export interface CustomerInteraction {
  id: number;
  customer_id: number;
  interaction_type: InteractionType;
  subject: string;
  description?: string;
  interaction_date: string;
  duration_minutes?: number;
  location?: string;
  attendees?: string;
  outcome?: string;
  follow_up_required: boolean;
  follow_up_date?: string;
  created_at: string;
  updated_at?: string;
  account_manager?: AccountManager;
}

export interface CustomerInteractionCreate {
  customer_id: number;
  interaction_type: InteractionType;
  subject: string;
  description?: string;
  interaction_date: string;
  duration_minutes?: number;
  location?: string;
  attendees?: string;
  outcome?: string;
  follow_up_required?: boolean;
  follow_up_date?: string;
  account_manager_id?: number;
}

export interface CustomerInteractionUpdate {
  interaction_type?: InteractionType;
  subject?: string;
  description?: string;
  interaction_date?: string;
  duration_minutes?: number;
  location?: string;
  attendees?: string;
  outcome?: string;
  follow_up_required?: boolean;
  follow_up_date?: string;
  account_manager_id?: number;
}

export interface CustomerInteractionResponse {
  success: boolean;
  message: string;
  data: CustomerInteraction;
}

export interface CustomerInteractionsResponse {
  success: boolean;
  message: string;
  data: CustomerInteraction[];
}
