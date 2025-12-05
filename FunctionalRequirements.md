# CRM Frontend - Fonksiyonel Gereksinimler

## 1. Genel Sistem Gereksinimleri

### 1.1 Kullanıcı Arayüzü
- **FR-1.1.1**: Sistem, responsive bir kullanıcı arayüzüne sahip olmalıdır
- **FR-1.1.2**: Sistem, modern ve premium bir tasarım sunmalıdır
- **FR-1.1.3**: Sistem, gradient renk şemaları (#6366F1 - #8B5CF6) kullanmalıdır
- **FR-1.1.4**: Sistem, kullanıcı dostu hata mesajları göstermelidir

### 1.2 Navigasyon
- **FR-1.2.1**: Sistem, üst kısımda sabit bir header (navigation bar) içermelidir
- **FR-1.2.2**: Sistem, sol tarafta daraltılabilir bir sidebar menüsü içermelidir
- **FR-1.2.3**: Sistem, alt kısımda sabit bir footer içermelidir
- **FR-1.2.4**: Sidebar, kullanıcı tarafından genişletilip daraltılabilmelidir

## 2. Müşteri Yönetimi (Customer Management)

### 2.1 Müşteri Listeleme
- **FR-2.1.1**: Sistem, tüm müşterileri tablo formatında listelemelidir
- **FR-2.1.2**: Müşteri listesi şu bilgileri içermelidir:
  - ID
  - Ad
  - Soyad
  - E-posta
  - TC Kimlik No
  - Baba Adı
  - Doğum Tarihi
  - Müşteri Sorumlusu (Account Manager)
- **FR-2.1.3**: Sistem, toplam müşteri sayısını görüntülemelidir
- **FR-2.1.4**: Tablo satırları üzerine gelindiğinde hover efekti gösterilmelidir
- **FR-2.1.5**: TC Kimlik No ve E-posta monospace font ile görüntülenmelidir
- **FR-2.1.6**: Doğum tarihi Türkçe format (GG.AA.YYYY) olarak gösterilmelidir
- **FR-2.1.7**: Müşteri Sorumlusu badge şeklinde renkli olarak gösterilmelidir
- **FR-2.1.8**: Müşteri yoksa "Henüz müşteri bulunmuyor" mesajı görüntülenmelidir

### 2.2 Müşteri Ekleme
- **FR-2.2.1**: Sistem, "Yeni Müşteri" butonu ile müşteri ekleme sayfasına yönlendirmelidir
- **FR-2.2.2**: Müşteri ekleme formu şu alanları içermelidir:
  - Ad (zorunlu, 2-50 karakter)
  - Soyad (zorunlu, 2-50 karakter)
  - E-posta (zorunlu, geçerli email formatı)
  - Şifre (zorunlu, minimum 6 karakter)
  - TC Kimlik No (zorunlu, tam 11 rakam)
  - Baba Adı (zorunlu, 2-50 karakter)
  - Doğum Tarihi (zorunlu, geçerli tarih)
  - Müşteri Sorumlusu (zorunlu, dropdown seçim)

### 2.3 Form Validasyonları
- **FR-2.3.1**: Tüm zorunlu alanlar doldurulmadan form gönderilememelidir
- **FR-2.3.2**: E-posta adresi geçerli bir email formatında olmalıdır
- **FR-2.3.3**: TC Kimlik No sadece 11 rakam içermelidir
- **FR-2.3.4**: Şifre minimum 6 karakter olmalıdır
- **FR-2.3.5**: Ad, Soyad ve Baba Adı 2-50 karakter arasında olmalıdır
- **FR-2.3.6**: Geçersiz alan girildiğinde kırmızı border ve hata mesajı gösterilmelidir
- **FR-2.3.7**: Hata mesajları Türkçe olmalıdır

### 2.4 Müşteri Kaydetme
- **FR-2.4.1**: Form geçerli olduğunda "Kaydet" butonu aktif olmalıdır
- **FR-2.4.2**: Kaydetme işlemi sırasında loading spinner gösterilmelidir
- **FR-2.4.3**: Kaydetme işlemi sırasında butonlar devre dışı bırakılmalıdır
- **FR-2.4.4**: Başarılı kayıt sonrası yeşil success mesajı gösterilmelidir
- **FR-2.4.5**: Başarılı kayıt sonrası 2 saniye sonra müşteri listesine yönlendirilmelidir
- **FR-2.4.6**: Hata durumunda kırmızı hata mesajı gösterilmelidir
- **FR-2.4.7**: Kayıtlı email hatası: "Bu email adresi zaten kayıtlı"
- **FR-2.4.8**: Kayıtlı TC hatası: "Bu TC Kimlik No zaten kayıtlı"

### 2.5 Müşteri-Sorumlu İlişkisi
- **FR-2.5.1**: Her müşteriye bir Müşteri Sorumlusu (Account Manager) atanabilmelidir
- **FR-2.5.2**: Müşteri Sorumlusu seçimi dropdown menü ile yapılmalıdır
- **FR-2.5.3**: Dropdown menüde Sorumlu Ad-Soyad (full_name) gösterilmelidir
- **FR-2.5.4**: Müşteri listesinde ilgili müşterinin sorumlusu görüntülenmelidir
- **FR-2.5.5**: Sorumlu bilgisi yoksa "-" işareti gösterilmelidir

## 3. Müşteri Sorumlusu Yönetimi (Account Manager)

### 3.1 Sorumlu Listeleme
- **FR-3.1.1**: Sistem, tüm müşteri sorumlularını API'den alabilmelidir
- **FR-3.1.2**: Sorumlu listesi müşteri ekleme formunda dropdown olarak gösterilmelidir
- **FR-3.1.3**: Dropdown loading durumunda spinner gösterilmelidir

## 4. API Entegrasyonları

### 4.1 Müşteri API'leri
- **FR-4.1.1**: Sistem, müşteri listesini `GET /api/v1/customers/` endpoint'inden almalıdır
- **FR-4.1.2**: Sistem, yeni müşteri kaydını `POST /api/v1/customers/` endpoint'ine göndermelidir
- **FR-4.1.3**: API URL: `http://localhost:8000`

### 4.2 Müşteri Sorumlusu API'leri
- **FR-4.2.1**: Sistem, sorumlu listesini `GET /api/v1/account-managers/` endpoint'inden almalıdır

### 4.3 Hata Yönetimi
- **FR-4.3.1**: API hatalarında kullanıcıya anlamlı mesajlar gösterilmelidir
- **FR-4.3.2**: Network hataları yakalanmalı ve kullanıcıya bildirilmelidir
- **FR-4.3.3**: Loading durumları görsel olarak kullanıcıya gösterilmelidir

## 5. Kullanıcı Arayüz Bileşenleri

### 5.1 Header (Üst Menü)
- **FR-5.1.1**: Logo ve uygulama adı görüntülenmelidir
- **FR-5.1.2**: Arama kutusu bulunmalıdır
- **FR-5.1.3**: Bildirim ikonu ve sayacı görüntülenmelidir
- **FR-5.1.4**: Kullanıcı profil menüsü (avatar, ad-soyad) bulunmalıdır
- **FR-5.1.5**: Profil dropdown menüsü şunları içermelidir:
  - Profilim
  - Ayarlar
  - Çıkış Yap

### 5.2 Sidebar (Yan Menü)
- **FR-5.2.1**: Menü şu öğeleri içermelidir:
  - Dashboard
  - Müşteriler (badge: toplam müşteri sayısı)
  - Fırsatlar (badge: aktif fırsat sayısı)
  - Görevler
  - Takvim
  - Raporlar
  - Ayarlar
- **FR-5.2.2**: Aktif menü öğesi mavi gradient ile vurgulanmalıdır
- **FR-5.2.3**: Menü daraltıldığında sadece ikonlar gösterilmelidir
- **FR-5.2.4**: Menü daraltıldığında tooltip ile menü isimleri gösterilmelidir
- **FR-5.2.5**: Collapse/expand butonu border çizgisinin önünde görünmelidir

### 5.3 Footer (Alt Menü)
- **FR-5.3.1**: Copyright bilgisi gösterilmelidir
- **FR-5.3.2**: Hızlı linkler (Hakkımızda, İletişim, Gizlilik, Şartlar) bulunmalıdır
- **FR-5.3.3**: Versiyon bilgisi badge ile gösterilmelidir
- **FR-5.3.4**: Sistem durumu (Çevrimiçi/Çevrimdışı) gösterilmelidir

## 6. Performans ve Kullanılabilirlik

### 6.1 Loading Durumları
- **FR-6.1.1**: Veri yüklenirken loading spinner gösterilmelidir
- **FR-6.1.2**: Form gönderilirken buton içinde spinner gösterilmelidir
- **FR-6.1.3**: Loading durumunda etkileşimler engellenmelidir

### 6.2 Responsive Tasarım
- **FR-6.2.1**: Uygulama mobil cihazlarda düzgün görüntülenmelidir
- **FR-6.2.2**: 768px altında sidebar otomatik daraltılmalıdır
- **FR-6.2.3**: Form alanları mobilde tek sütun olmalıdır
- **FR-6.2.4**: Tablo mobilde yatay kaydırma yapılabilmelidir

### 6.3 Animasyonlar ve Geçişler
- **FR-6.3.1**: Sayfa geçişleri smooth olmalıdır
- **FR-6.3.2**: Buton hover efektleri bulunmalıdır
- **FR-6.3.3**: Success/error mesajları slide-in animasyonu ile gösterilmelidir
- **FR-6.3.4**: Modal/dropdown açılma-kapanma animasyonları olmalıdır

## 7. Güvenlik Gereksinimleri

### 7.1 Veri Güvenliği
- **FR-7.1.1**: Şifre alanı password input tipinde olmalıdır
- **FR-7.1.2**: API yanıtlarında şifre döndürülmemelidir
- **FR-7.1.3**: Hassas veriler (TC, Email) güvenli şekilde taşınmalıdır

### 7.2 Form Güvenliği
- **FR-7.2.1**: XSS saldırılarına karşı input sanitization yapılmalıdır
- **FR-7.2.2**: CSRF koruması olmalıdır
- **FR-7.2.3**: SQL injection'a karşı backend'de korunmalıdır

## 8. Teknik Gereksinimler

### 8.1 Framework ve Teknoloji
- **FR-8.1.1**: Angular framework kullanılmalıdır
- **FR-8.1.2**: Standalone component mimarisi kullanılmalıdır
- **FR-8.1.3**: Reactive Forms kullanılmalıdır
- **FR-8.1.4**: RxJS Observable pattern kullanılmalıdır
- **FR-8.1.5**: TypeScript strict mode aktif olmalıdır

### 8.2 Kod Organizasyonu
- **FR-8.2.1**: Core modülü singleton servisler içermelidir
- **FR-8.2.2**: Shared modülü reusable component'ler içermelidir
- **FR-8.2.3**: Feature modülleri lazy loading ile yüklenmelidir
- **FR-8.2.4**: Her feature kendi service'ine sahip olmalıdır

### 8.3 Stil Yönetimi
- **FR-8.3.1**: CSS değişkenleri global olarak tanımlanmalıdır
- **FR-8.3.2**: Component bazlı stil dosyaları kullanılmalıdır
- **FR-8.3.3**: Utility class'lar tanımlanmalıdır
- **FR-8.3.4**: Responsive breakpoint'ler standart olmalıdır

## 9. Gelecek Özellikler (Planlanan)

### 9.1 Dashboard
- **FR-9.1.1**: İstatistik kartları gösterilecek
- **FR-9.1.2**: Grafikler ve charts entegre edilecek

### 9.2 Fırsatlar (Opportunities)
- **FR-9.2.1**: Satış fırsatları yönetimi eklenecek
- **FR-9.2.2**: Pipeline görünümü olacak

### 9.3 Görevler (Tasks)
- **FR-9.3.1**: Görev oluşturma/düzenleme eklenecek
- **FR-9.3.2**: Görev durumu takibi yapılacak

### 9.4 Takvim (Calendar)
- **FR-9.4.1**: Takvim görünümü eklenecek
- **FR-9.4.2**: Randevu yönetimi yapılacak

### 9.5 Raporlar (Reports)
- **FR-9.5.1**: Çeşitli raporlama ekranları eklenecek
- **FR-9.5.2**: Export (PDF, Excel) özellikleri olacak

### 9.6 Ayarlar (Settings)
- **FR-9.6.1**: Kullanıcı ayarları yönetimi eklenecek
- **FR-9.6.2**: Sistem konfigürasyonları yapılabilecek

## 10. Veri Modelleri

### 10.1 Customer (Müşteri)
```typescript
{
  id: number
  first_name: string
  last_name: string
  email: string
  nat_id: string (11 karakter)
  father_name: string
  birth_date: string (YYYY-MM-DD)
  account_manager?: AccountManager
}
```

### 10.2 Account Manager (Müşteri Sorumlusu)
```typescript
{
  id: number
  first_name: string
  last_name: string
  full_name: string
}
```

### 10.3 Customer Create Request
```typescript
{
  first_name: string
  last_name: string
  email: string
  password: string
  nat_id: string
  father_name: string
  birth_date: string
  account_manager_id: number
}
```

---

**Doküman Versiyonu**: 1.0  
**Oluşturulma Tarihi**: 28 Kasım 2025  
**Son Güncelleme**: 28 Kasım 2025  
**Durum**: Aktif Geliştirme
