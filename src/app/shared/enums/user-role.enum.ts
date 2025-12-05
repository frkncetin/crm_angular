export enum UserRole {
  CUSTOMER = 'customer',
  CRM_ADMIN = 'crm_admin'
}

export const UserRoleLabels: Record<UserRole, string> = {
  [UserRole.CUSTOMER]: 'Müşteri',
  [UserRole.CRM_ADMIN]: 'CRM Yöneticisi'
};
