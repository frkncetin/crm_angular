export enum CustomerType {
  INDIVIDUAL = 'individual',
  CORPORATE = 'corporate'
}

export enum Sector {
  TECHNOLOGY = 'technology',
  FINANCE = 'finance',
  HEALTHCARE = 'healthcare',
  EDUCATION = 'education',
  RETAIL = 'retail',
  MANUFACTURING = 'manufacturing',
  CONSTRUCTION = 'construction',
  REAL_ESTATE = 'real_estate',
  AUTOMOTIVE = 'automotive',
  ENERGY = 'energy',
  TELECOMMUNICATIONS = 'telecommunications',
  TRANSPORTATION = 'transportation',
  HOSPITALITY = 'hospitality',
  AGRICULTURE = 'agriculture',
  MEDIA = 'media',
  LEGAL = 'legal',
  CONSULTING = 'consulting',
  INSURANCE = 'insurance',
  OTHER = 'other'
}

export enum ImportanceLevel {
  LOW = 'low',
  MEDIUM = 'medium',
  HIGH = 'high',
  VIP = 'vip'
}

// Display labels for UI
export const SectorLabels: Record<Sector, string> = {
  [Sector.TECHNOLOGY]: 'Teknoloji',
  [Sector.FINANCE]: 'Finans',
  [Sector.HEALTHCARE]: 'Sağlık',
  [Sector.EDUCATION]: 'Eğitim',
  [Sector.RETAIL]: 'Perakende',
  [Sector.MANUFACTURING]: 'İmalat',
  [Sector.CONSTRUCTION]: 'İnşaat',
  [Sector.REAL_ESTATE]: 'Gayrimenkul',
  [Sector.AUTOMOTIVE]: 'Otomotiv',
  [Sector.ENERGY]: 'Enerji',
  [Sector.TELECOMMUNICATIONS]: 'Telekomünikasyon',
  [Sector.TRANSPORTATION]: 'Ulaşım',
  [Sector.HOSPITALITY]: 'Otelcilik',
  [Sector.AGRICULTURE]: 'Tarım',
  [Sector.MEDIA]: 'Medya',
  [Sector.LEGAL]: 'Hukuk',
  [Sector.CONSULTING]: 'Danışmanlık',
  [Sector.INSURANCE]: 'Sigorta',
  [Sector.OTHER]: 'Diğer'
};

export const ImportanceLevelLabels: Record<ImportanceLevel, string> = {
  [ImportanceLevel.LOW]: 'Düşük',
  [ImportanceLevel.MEDIUM]: 'Orta',
  [ImportanceLevel.HIGH]: 'Yüksek',
  [ImportanceLevel.VIP]: 'VIP'
};

export const ImportanceLevelColors: Record<ImportanceLevel, string> = {
  [ImportanceLevel.LOW]: '#94A3B8',      // Gri
  [ImportanceLevel.MEDIUM]: '#F59E0B',   // Turuncu
  [ImportanceLevel.HIGH]: '#EF4444',     // Kırmızı
  [ImportanceLevel.VIP]: '#F59E0B'       // Altın
};
