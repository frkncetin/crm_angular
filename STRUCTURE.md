# Kurumsal Klasör Yapısı

## Klasör Yapısı Açıklaması

```
src/
├── app/
│   ├── core/                    # Singleton servisler ve uygulama çapında kullanılan modüller
│   │   ├── guards/              # Route koruma servisleri (AuthGuard, RoleGuard, vb.)
│   │   ├── interceptors/        # HTTP interceptor'lar (token, error handling, vb.)
│   │   ├── services/            # Singleton servisler (AuthService, ApiService, vb.)
│   │   ├── models/              # Uygulama genelinde kullanılan interface ve model'ler
│   │   ├── constants/           # Sabitler ve enum'lar
│   │   └── core.module.ts       # Core modülü (sadece AppModule'de import edilir)
│   │
│   ├── shared/                  # Paylaşılan componentler, directive'ler ve pipe'lar
│   │   ├── components/          # Yeniden kullanılabilir UI componentleri
│   │   ├── directives/          # Custom directive'ler
│   │   ├── pipes/               # Custom pipe'lar
│   │   ├── utils/               # Yardımcı fonksiyonlar
│   │   └── shared.module.ts     # Shared modülü
│   │
│   ├── features/                # Feature modülleri (lazy loading için)
│   │   └── [feature-name]/      # Her bir feature'ın kendi klasörü
│   │       ├── components/      # Feature'a özel componentler
│   │       ├── services/        # Feature'a özel servisler
│   │       ├── models/          # Feature'a özel modeller
│   │       └── [feature].module.ts
│   │
│   ├── layout/                  # Layout componentleri
│   │   ├── header/              # Header component
│   │   ├── footer/              # Footer component
│   │   └── sidebar/             # Sidebar component
│   │
│   └── app.component.ts         # Ana component
│
├── assets/                      # Statik dosyalar
│   ├── images/                  # Resim dosyaları
│   ├── icons/                   # Icon dosyaları
│   └── fonts/                   # Font dosyaları
│
└── environments/                # Environment konfigürasyonları
    ├── environment.ts           # Development ortamı
    └── environment.prod.ts      # Production ortamı
```

## Modül Açıklamaları

### Core Module
- Uygulama genelinde **tek bir instance** olması gereken servisler
- Sadece `AppModule`'de import edilmelidir
- Örnek: AuthService, ApiService, ErrorHandlerService

### Shared Module
- Birden fazla feature'da kullanılan **yeniden kullanılabilir** componentler
- İhtiyaç duyulan modüllerde import edilir
- Örnek: Button, Modal, Table gibi generic componentler

### Features Module
- İş mantığı içeren feature modülleri
- **Lazy loading** ile yüklenebilir
- Her feature kendi içinde bağımsızdır

### Layout Module
- Sayfa düzeni ile ilgili componentler
- Header, Footer, Sidebar gibi yapısal elementler

## Kullanım Prensipleri

1. **Core Module**: Sadece AppModule'de import et
2. **Shared Module**: Gerekli olduğu yerlerde import et
3. **Feature Modules**: Lazy loading kullan
4. **Services**: Core'da singleton, feature'larda provide et
5. **Models**: İlgili klasörlerde tut (core veya feature)
