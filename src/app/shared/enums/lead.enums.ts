export enum LeadSource {
  WEB = 'web',
  REFERRAL = 'referral',
  CAMPAIGN = 'campaign',
  COLD_CALL = 'cold_call',
  SOCIAL_MEDIA = 'social_media',
  EVENT = 'event',
  PARTNER = 'partner',
  OTHER = 'other'
}

export enum LeadStatus {
  NEW = 'new',
  CONTACTED = 'contacted',
  QUALIFIED = 'qualified',
  UNQUALIFIED = 'unqualified',
  CONVERTED = 'converted'
}

export enum LeadScore {
  COLD = 'cold',
  WARM = 'warm',
  HOT = 'hot',
  VERY_HOT = 'very_hot'
}

export const LeadSourceLabels: Record<LeadSource, string> = {
  [LeadSource.WEB]: '🌐 Web Sitesi',
  [LeadSource.REFERRAL]: '👥 Referans',
  [LeadSource.CAMPAIGN]: '📧 Kampanya',
  [LeadSource.COLD_CALL]: '📞 Soğuk Arama',
  [LeadSource.SOCIAL_MEDIA]: '📱 Sosyal Medya',
  [LeadSource.EVENT]: '🎪 Etkinlik',
  [LeadSource.PARTNER]: '🤝 Partner',
  [LeadSource.OTHER]: '📋 Diğer'
};

export const LeadStatusLabels: Record<LeadStatus, string> = {
  [LeadStatus.NEW]: 'Yeni',
  [LeadStatus.CONTACTED]: 'İletişime Geçildi',
  [LeadStatus.QUALIFIED]: 'Kalifiye',
  [LeadStatus.UNQUALIFIED]: 'Diskalifiye',
  [LeadStatus.CONVERTED]: 'Müşteriye Dönüştü'
};

export const LeadStatusColors: Record<LeadStatus, string> = {
  [LeadStatus.NEW]: '#3B82F6',
  [LeadStatus.CONTACTED]: '#F59E0B',
  [LeadStatus.QUALIFIED]: '#10B981',
  [LeadStatus.UNQUALIFIED]: '#6B7280',
  [LeadStatus.CONVERTED]: '#8B5CF6'
};

export const LeadScoreLabels: Record<LeadScore, string> = {
  [LeadScore.COLD]: '🥶 Soğuk',
  [LeadScore.WARM]: '🌤️ Ilık',
  [LeadScore.HOT]: '🔥 Sıcak',
  [LeadScore.VERY_HOT]: '🔥🔥 Çok Sıcak'
};

export const LeadScoreColors: Record<LeadScore, string> = {
  [LeadScore.COLD]: '#94A3B8',
  [LeadScore.WARM]: '#FBBF24',
  [LeadScore.HOT]: '#F97316',
  [LeadScore.VERY_HOT]: '#DC2626'
};

export const LeadScoreBgColors: Record<LeadScore, string> = {
  [LeadScore.COLD]: '#F1F5F9',
  [LeadScore.WARM]: '#FEF3C7',
  [LeadScore.HOT]: '#FFEDD5',
  [LeadScore.VERY_HOT]: '#FEE2E2'
};
