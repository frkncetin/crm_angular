export interface AccountManager {
  id: number;
  first_name: string;
  last_name: string;
  full_name: string;
}

export interface AccountManagersResponse {
  success: boolean;
  message: string;
  data: {
    total: number;
    account_managers: AccountManager[];
  };
}
