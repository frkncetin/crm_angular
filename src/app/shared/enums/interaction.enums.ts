export enum InteractionType {
  MEETING = 'meeting',
  CALL = 'call',
  EMAIL = 'email',
  NOTE = 'note',
  TASK = 'task',
  DEMO = 'demo',
  VISIT = 'visit',
  OTHER = 'other'
}

// Display labels for UI
export const InteractionTypeLabels: Record<InteractionType, string> = {
  [InteractionType.MEETING]: 'Toplantı',
  [InteractionType.CALL]: 'Telefon Görüşmesi',
  [InteractionType.EMAIL]: 'E-posta',
  [InteractionType.NOTE]: 'Not',
  [InteractionType.TASK]: 'Görev',
  [InteractionType.DEMO]: 'Demo',
  [InteractionType.VISIT]: 'Ziyaret',
  [InteractionType.OTHER]: 'Diğer'
};

// Icons for UI (Unicode emojis)
export const InteractionTypeIcons: Record<InteractionType, string> = {
  [InteractionType.MEETING]: '📅',
  [InteractionType.CALL]: '📞',
  [InteractionType.EMAIL]: '📧',
  [InteractionType.NOTE]: '📝',
  [InteractionType.TASK]: '✓',
  [InteractionType.DEMO]: '💻',
  [InteractionType.VISIT]: '🏢',
  [InteractionType.OTHER]: '📌'
};

// Colors for UI
export const InteractionTypeColors: Record<InteractionType, string> = {
  [InteractionType.MEETING]: '#6366F1',
  [InteractionType.CALL]: '#10B981',
  [InteractionType.EMAIL]: '#3B82F6',
  [InteractionType.NOTE]: '#8B5CF6',
  [InteractionType.TASK]: '#F59E0B',
  [InteractionType.DEMO]: '#EC4899',
  [InteractionType.VISIT]: '#14B8A6',
  [InteractionType.OTHER]: '#6B7280'
};
