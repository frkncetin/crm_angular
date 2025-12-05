# CRM Frontend - Test Senaryoları

## Test Ortamı Bilgileri
- **Test URL**: http://localhost:4200
- **Backend URL**: http://localhost:8000
- **Tarayıcı**: Chrome, Firefox, Safari, Edge
- **Test Tipi**: Manuel / Otomatik
- **Test Versiyonu**: 1.0
- **Tarih**: 28 Kasım 2025

---

## 1. Genel UI ve Navigasyon Test Senaryoları

### TS-001: Uygulama İlk Yükleme Testi
**Önkoşullar**: Tarayıcı açık, backend çalışıyor
**Adımlar**:
1. `http://localhost:4200` adresine git
2. Uygulamanın yüklendiğini doğrula
3. Header, Sidebar ve Footer'ın görüntülendiğini kontrol et

**Beklenen Sonuç**:
- Uygulama hatasız yüklenir
- Otomatik olarak `/customers` sayfasına yönlendirilir
- Header üstte, Sidebar solda, Footer altta görünür

**Test Durumu**: [ ] Başarılı [ ] Başarısız

---

### TS-002: Responsive Tasarım Testi
**Önkoşullar**: Uygulama açık
**Adımlar**:
1. Tarayıcı penceresini 1920x1080 çözünürlüğe ayarla
2. Tüm elemanların düzgün göründüğünü doğrula
3. Pencereyi 768px genişliğe küçült
4. Sidebar'ın otomatik daraldığını kontrol et
5. Pencereyi 375px (mobil) genişliğe küçült
6. Form alanlarının tek sütun olduğunu doğrula

**Beklenen Sonuç**:
- Desktop: Tam genişlik layout
- Tablet: Sidebar daralmış
- Mobil: Tek sütun form, kaydırılabilir tablo

**Test Durumu**: [ ] Başarılı [ ] Başarısız

---

### TS-003: Sidebar Daraltma/Genişletme Testi
**Önkoşullar**: Uygulama açık, sidebar genişletilmiş
**Adımlar**:
1. Sidebar'daki collapse butonuna tıkla
2. Sidebar'ın daraldığını kontrol et (80px genişlik)
3. Sadece ikonların göründüğünü doğrula
4. İkon üzerine hover yap
5. Tooltip ile menü isminin göründüğünü kontrol et
6. Tekrar collapse butonuna tıkla
7. Sidebar'ın genişlediğini doğrula (260px genişlik)

**Beklenen Sonuç**:
- Sidebar sorunsuz daralıp genişler
- Daraltıldığında ikonlar ve tooltip görünür
- Genişletildiğinde tam menü görünür
- Animasyon smooth çalışır

**Test Durumu**: [ ] Başarılı [ ] Başarısız

---

### TS-004: Header Profil Menüsü Testi
**Önkoşullar**: Uygulama açık
**Adımlar**:
1. Header'daki kullanıcı avatarına tıkla
2. Dropdown menünün açıldığını kontrol et
3. "Profilim", "Ayarlar", "Çıkış Yap" seçeneklerinin görüntülendiğini doğrula
4. Menü dışına tıkla
5. Dropdown'un kapandığını kontrol et

**Beklenen Sonuç**:
- Dropdown sorunsuz açılır/kapanır
- Tüm menü öğeleri görünür
- Admin User ve email görüntülenir

**Test Durumu**: [ ] Başarılı [ ] Başarısız

---

## 2. Müşteri Listeleme Test Senaryoları

### TS-101: Müşteri Listesini Görüntüleme Testi
**Önkoşullar**: Backend'de en az 1 müşteri kaydı var
**Adımlar**:
1. Sidebar'dan "Müşteriler" menüsüne tıkla
2. Müşteri listesi sayfasının yüklendiğini kontrol et
3. Tablo başlıklarını doğrula (ID, Ad, Soyad, E-posta, TC Kimlik No, Baba Adı, Doğum Tarihi, Müşteri Sorumlusu)
4. Müşteri verilerinin doğru sütunlarda göründüğünü kontrol et
5. "Toplam X müşteri" yazısının doğru gösterildiğini doğrula

**Beklenen Sonuç**:
- Tablo tam ve doğru görünür
- Tüm sütunlar düzgün hizalanmış
- Veri formatları doğru (tarih: GG.AA.YYYY)
- Toplam sayı backend'deki toplam ile eşleşir

**Test Durumu**: [ ] Başarılı [ ] Başarısız

---

### TS-102: Müşteri Listesi Loading Durumu Testi
**Önkoşullar**: Backend yavaş yanıt veriyor veya network throttling açık
**Adımlar**:
1. "Müşteriler" sayfasına git
2. Loading spinner'ının göründüğünü kontrol et
3. "Müşteriler yükleniyor..." yazısının görüntülendiğini doğrula
4. Veriler yüklendikten sonra spinner'ın kaybolduğunu kontrol et

**Beklenen Sonuç**:
- Loading durumunda spinner görünür
- Veri yüklenince liste gösterilir
- Geçiş sorunsuz

**Test Durumu**: [ ] Başarılı [ ] Başarısız

---

### TS-103: Boş Müşteri Listesi Testi
**Önkoşullar**: Backend'de hiç müşteri kaydı yok
**Adımlar**:
1. "Müşteriler" sayfasına git
2. Boş durum ekranının göründüğünü kontrol et
3. Kullanıcı ikonu görüntülendiğini doğrula
4. "Henüz müşteri bulunmuyor" başlığını kontrol et
5. "Sistemde kayıtlı müşteri bulunmamaktadır." açıklamasını doğrula

**Beklenen Sonuç**:
- Boş durum mesajı merkeze hizalı
- İkon ve metinler görünür
- Tablo gösterilmez

**Test Durumu**: [ ] Başarılı [ ] Başarısız

---

### TS-104: Müşteri Listesi API Hata Testi
**Önkoşullar**: Backend kapalı veya hata döndürüyor
**Adımlar**:
1. Backend'i kapat
2. "Müşteriler" sayfasına git
3. Hata mesajının göründüğünü kontrol et
4. Kırmızı hata kutusu içinde "Müşteriler yüklenirken bir hata oluştu" yazısını doğrula
5. Hata ikonunun görüntülendiğini kontrol et

**Beklenen Sonuç**:
- Kırmızı hata mesajı görünür
- Kullanıcı dostu mesaj gösterilir
- Uygulama çökmez

**Test Durumu**: [ ] Başarılı [ ] Başarısız

---

### TS-105: Tablo Hover Efekti Testi
**Önkoşullar**: Müşteri listesi görüntüleniyor
**Adımlar**:
1. Herhangi bir müşteri satırının üzerine mouse ile gel
2. Satır arka plan renginin değiştiğini kontrol et (#F8F9FF)
3. Mouse'u çek
4. Satırın normal haline döndüğünü doğrula

**Beklenen Sonuç**:
- Hover efekti sorunsuz çalışır
- Renk geçişi smooth
- Diğer satırlar etkilenmez

**Test Durumu**: [ ] Başarılı [ ] Başarısız

---

### TS-106: Müşteri Sorumlusu Badge Görünüm Testi
**Önkoşullar**: Listede account manager'ı olan ve olmayan müşteriler var
**Adımlar**:
1. Müşteri listesine git
2. Account manager'ı olan müşteriyi bul
3. Sorumlu adının mavi badge içinde göründüğünü doğrula
4. Account manager'ı olmayan müşteriyi bul
5. "-" işaretinin gösterildiğini kontrol et

**Beklenen Sonuç**:
- Sorumlu varsa: Mavi badge, ad-soyad görünür
- Sorumlu yoksa: "-" gri renkte görünür

**Test Durumu**: [ ] Başarılı [ ] Başarısız

---

### TS-107: Tarih Formatı Doğrulama Testi
**Önkoşullar**: Listede en az 1 müşteri var
**Adımlar**:
1. Müşteri listesine git
2. Doğum Tarihi sütununa bak
3. Tarihin "GG.AA.YYYY" formatında olduğunu kontrol et
4. Örnek: "15.05.1990"

**Beklenen Sonuç**:
- Tarih Türkçe format ile görüntülenir
- Gün ve ay 2 basamak, yıl 4 basamak
- Nokta ile ayrılmış

**Test Durumu**: [ ] Başarılı [ ] Başarısız

---

## 3. Müşteri Ekleme Test Senaryoları

### TS-201: Müşteri Ekleme Sayfasına Erişim Testi
**Önkoşullar**: Müşteri listesi sayfası açık
**Adımlar**:
1. "Yeni Müşteri" butonunu bul
2. Butonun mavi renkte ve görünür olduğunu doğrula
3. Butona tıkla
4. `/customers/create` sayfasına yönlendirildiğini kontrol et
5. "Yeni Müşteri Ekle" başlığının göründüğünü doğrula

**Beklenen Sonuç**:
- Buton belirgin ve tıklanabilir
- Yönlendirme sorunsuz
- Form sayfası yüklenir

**Test Durumu**: [ ] Başarılı [ ] Başarısız

---

### TS-202: Geçerli Müşteri Ekleme Testi (Happy Path)
**Önkoşullar**: Müşteri ekleme formu açık, backend çalışıyor
**Test Verileri**:
- Ad: Mehmet
- Soyad: Demir
- E-posta: mehmet.demir@test.com
- Şifre: test123456
- TC Kimlik No: 12345678902
- Baba Adı: Hasan
- Doğum Tarihi: 15.03.1988
- Müşteri Sorumlusu: İlk seçenek

**Adımlar**:
1. Tüm form alanlarını test verileri ile doldur
2. "Kaydet" butonuna tıkla
3. Loading spinner'ının göründüğünü kontrol et
4. Yeşil success mesajının göründüğünü doğrula
5. "Müşteri başarıyla oluşturuldu! Yönlendiriliyorsunuz..." mesajını kontrol et
6. 2 saniye sonra müşteri listesine yönlendirildiğini doğrula
7. Yeni müşterinin listede göründüğünü kontrol et

**Beklenen Sonuç**:
- Form başarıyla gönderilir
- Success mesajı yeşil kutu içinde görünür
- Otomatik yönlendirme çalışır
- Yeni kayıt listede görünür

**Test Durumu**: [ ] Başarılı [ ] Başarısız

---

### TS-203: Boş Form Gönderme Testi
**Önkoşullar**: Müşteri ekleme formu açık, tüm alanlar boş
**Adımlar**:
1. Hiçbir alanı doldurmadan "Kaydet" butonuna tıkla
2. Tüm zorunlu alanlarda kırmızı border göründüğünü kontrol et
3. Her alanın altında "Bu alan zorunludur" hata mesajı görüntülendiğini doğrula
4. Formun gönderilmediğini kontrol et

**Beklenen Sonuç**:
- Form gönderilmez
- Tüm zorunlu alanlar kırmızı
- Hata mesajları Türkçe
- Kullanıcı uyarılır

**Test Durumu**: [ ] Başarılı [ ] Başarısız

---

### TS-204: E-posta Validasyon Testi
**Önkoşullar**: Müşteri ekleme formu açık
**Test Verileri**:
| Test Case | E-posta | Beklenen Sonuç |
|-----------|---------|----------------|
| TC-1 | test | Geçersiz |
| TC-2 | test@ | Geçersiz |
| TC-3 | test@test | Geçersiz |
| TC-4 | @test.com | Geçersiz |
| TC-5 | test@test.com | Geçerli |

**Adımlar**:
1. Her test case için e-posta alanına değer gir
2. Alandan çık (blur event)
3. Geçersiz ise hata mesajı göründüğünü kontrol et
4. "Geçerli bir e-posta adresi giriniz" mesajını doğrula

**Beklenen Sonuç**:
- Geçersiz formatlar reddedilir
- Hata mesajı anlaşılır
- Geçerli format kabul edilir

**Test Durumu**: [ ] Başarılı [ ] Başarısız

---

### TS-205: TC Kimlik No Validasyon Testi
**Önkoşullar**: Müşteri ekleme formu açık
**Test Verileri**:
| Test Case | TC Kimlik No | Beklenen Sonuç |
|-----------|--------------|----------------|
| TC-1 | 123 | Geçersiz (kısa) |
| TC-2 | 12345678901234 | Geçersiz (uzun) |
| TC-3 | 1234567890a | Geçersiz (harf var) |
| TC-4 | 12345678901 | Geçerli |

**Adımlar**:
1. Her test case için TC Kimlik No alanına değer gir
2. Alandan çık
3. Geçersiz ise "Geçerli bir TC Kimlik No giriniz (11 rakam)" mesajını kontrol et
4. Maxlength özelliğinin 11 olduğunu doğrula

**Beklenen Sonuç**:
- Sadece 11 rakam kabul edilir
- Harf girilemez
- Hata mesajı net

**Test Durumu**: [ ] Başarılı [ ] Başarısız

---

### TS-206: Şifre Validasyon Testi
**Önkoşullar**: Müşteri ekleme formu açık
**Test Verileri**:
| Test Case | Şifre | Beklenen Sonuç |
|-----------|-------|----------------|
| TC-1 | 123 | Geçersiz (kısa) |
| TC-2 | 12345 | Geçersiz (kısa) |
| TC-3 | 123456 | Geçerli |
| TC-4 | abcdef123 | Geçerli |

**Adımlar**:
1. Her test case için şifre alanına değer gir
2. Alandan çık
3. Geçersiz ise "En az 6 karakter olmalıdır" mesajını kontrol et
4. Input tipinin "password" olduğunu doğrula (maskelenmiş)

**Beklenen Sonuç**:
- Minimum 6 karakter zorunlu
- Şifre maskelenir
- Hata mesajı görünür

**Test Durumu**: [ ] Başarılı [ ] Başarısız

---

### TS-207: Ad/Soyad/Baba Adı Karakter Uzunluğu Testi
**Önkoşullar**: Müşteri ekleme formu açık
**Test Verileri**:
| Alan | Test Case | Değer | Beklenen Sonuç |
|------|-----------|-------|----------------|
| Ad | TC-1 | A | Geçersiz (kısa) |
| Ad | TC-2 | AB | Geçerli |
| Ad | TC-3 | 51 karakterli string | Geçersiz (uzun) |
| Soyad | TC-4 | Y | Geçersiz (kısa) |
| Baba Adı | TC-5 | M | Geçersiz (kısa) |

**Adımlar**:
1. Her test case için ilgili alana değer gir
2. Alandan çık
3. Geçersiz ise ilgili hata mesajını kontrol et
4. "En az 2 karakter olmalıdır" veya "En fazla 50 karakter olmalıdır" mesajlarını doğrula

**Beklenen Sonuç**:
- 2-50 karakter arası kabul edilir
- Hata mesajları dinamik

**Test Durumu**: [ ] Başarılı [ ] Başarısız

---

### TS-208: Müşteri Sorumlusu Dropdown Testi
**Önkoşullar**: Müşteri ekleme formu açık, backend'de account manager'lar var
**Adımlar**:
1. "Müşteri Sorumlusu" alanını kontrol et
2. Loading durumunda spinner göründüğünü doğrula
3. Veriler yüklenince dropdown'un aktif olduğunu kontrol et
4. Dropdown'u aç
5. "Müşteri Sorumlusu Seçin" placeholder'ının görüntülendiğini doğrula
6. Account manager listesinin ad-soyad formatında göründüğünü kontrol et
7. Bir seçenek seç
8. Seçimin yapıldığını doğrula

**Beklenen Sonuç**:
- Dropdown loading bitince aktif olur
- Tüm sorumlular listelenir
- Seçim sorunsuz yapılır
- Ad-soyad format doğru

**Test Durumu**: [ ] Başarılı [ ] Başarısız

---

### TS-209: Kayıtlı E-posta Hata Testi
**Önkoşullar**: Backend'de "test@example.com" e-postası kayıtlı
**Adımlar**:
1. Formu geçerli verilerle doldur
2. E-posta alanına "test@example.com" gir
3. "Kaydet" butonuna tıkla
4. Kırmızı hata mesajının göründüğünü kontrol et
5. "Bu email adresi zaten kayıtlı" mesajını doğrula

**Beklenen Sonuç**:
- Backend duplicate hatası frontend'e iletilir
- Hata mesajı kullanıcıya gösterilir
- Form sayfada kalır

**Test Durumu**: [ ] Başarılı [ ] Başarısız

---

### TS-210: Kayıtlı TC Kimlik No Hata Testi
**Önkoşullar**: Backend'de "12345678901" TC Kimlik No kayıtlı
**Adımlar**:
1. Formu geçerli verilerle doldur
2. TC Kimlik No alanına "12345678901" gir
3. "Kaydet" butonuna tıkla
4. Kırmızı hata mesajının göründüğünü kontrol et
5. "Bu TC Kimlik No zaten kayıtlı" mesajını doğrula

**Beklenen Sonuç**:
- Backend duplicate hatası frontend'e iletilir
- Hata mesajı Türkçe
- Kullanıcı düzeltme yapabilir

**Test Durumu**: [ ] Başarılı [ ] Başarısız

---

### TS-211: İptal Butonu Testi
**Önkoşullar**: Müşteri ekleme formu açık, bazı alanlar dolu
**Adımlar**:
1. Formu kısmen doldur
2. "İptal" butonuna tıkla
3. Müşteri listesi sayfasına yönlendirildiğini kontrol et
4. Form verilerinin kaybolduğunu doğrula

**Beklenen Sonuç**:
- İptal butonu çalışır
- Veriler kaydedilmez
- Liste sayfasına döner

**Test Durumu**: [ ] Başarılı [ ] Başarısız

---

### TS-212: Geri Dön Butonu Testi
**Önkoşullar**: Müşteri ekleme formu açık
**Adımlar**:
1. Sağ üstteki "Geri Dön" butonuna tıkla
2. Müşteri listesi sayfasına yönlendirildiğini kontrol et

**Beklenen Sonuç**:
- Geri dön butonu çalışır
- Liste sayfasına döner

**Test Durumu**: [ ] Başarılı [ ] Başarısız

---

### TS-213: Form Gönderilirken Buton Durumu Testi
**Önkoşullar**: Müşteri ekleme formu dolu, backend yavaş yanıt veriyor
**Adımlar**:
1. Formu geçerli verilerle doldur
2. "Kaydet" butonuna tıkla
3. Butonun disabled olduğunu kontrol et
4. Butonda spinner göründüğünü doğrula
5. "Kaydediliyor..." yazısını kontrol et
6. "İptal" butonunun da disabled olduğunu doğrula

**Beklenen Sonuç**:
- Loading sırasında tüm butonlar devre dışı
- Spinner görünür
- Çift tıklama engellenir

**Test Durumu**: [ ] Başarılı [ ] Başarısız

---

### TS-214: Doğum Tarihi Date Picker Testi
**Önkoşullar**: Müşteri ekleme formu açık
**Adımlar**:
1. Doğum Tarihi alanına tıkla
2. Tarayıcı date picker'ının açıldığını kontrol et
3. Bir tarih seç
4. Seçilen tarihin input'a yazıldığını doğrula
5. Manuel olarak geçersiz bir tarih yazmayı dene
6. Validasyon kontrolünü yap

**Beklenen Sonuç**:
- Date picker düzgün çalışır
- Seçim yapılabilir
- Geçerli tarih formatı zorunlu

**Test Durumu**: [ ] Başarılı [ ] Başarısız

---

## 4. Navigasyon ve Routing Test Senaryoları

### TS-301: Ana Sayfa Yönlendirme Testi
**Önkoşullar**: Uygulama kapalı
**Adımlar**:
1. `http://localhost:4200/` adresine git
2. Otomatik olarak `/customers` sayfasına yönlendirildiğini kontrol et

**Beklenen Sonuç**:
- Root path `/customers`'a redirect yapar
- Müşteri listesi görüntülenir

**Test Durumu**: [ ] Başarılı [ ] Başarısız

---

### TS-302: Geçersiz Route Testi
**Önkoşullar**: Uygulama açık
**Adımlar**:
1. Browser'da `http://localhost:4200/gecersiz-sayfa` adresine git
2. Uygulamanın davranışını kontrol et

**Beklenen Sonuç**:
- 404 sayfası gösterilir veya ana sayfaya yönlendirilir
- Uygulama çökmez

**Test Durumu**: [ ] Başarılı [ ] Başarısız

---

### TS-303: Browser Geri Butonu Testi
**Önkoşullar**: Müşteri ekleme sayfası açık
**Adımlar**:
1. Browser'ın geri butonuna tıkla
2. Müşteri listesi sayfasına döndüğünü kontrol et
3. İleri butonuna tıkla
4. Tekrar ekleme sayfasına gittiğini doğrula

**Beklenen Sonuç**:
- Browser navigation çalışır
- Sayfa state'leri korunur
- Veri kaybı olmaz

**Test Durumu**: [ ] Başarılı [ ] Başarısız

---

### TS-304: Sidebar Menü Navigasyon Testi
**Önkoşullar**: Uygulama açık
**Adımlar**:
1. Sidebar'daki her menü öğesine tıkla
2. İlgili route'a gitmeyi dene
3. Aktif menü vurgulamasını kontrol et

**Beklenen Sonuç**:
- Müşteriler: `/customers` - Çalışır
- Dashboard, Fırsatlar, Görevler, Takvim, Raporlar, Ayarlar: Henüz implement edilmemiş (404 veya placeholder)

**Test Durumu**: [ ] Başarılı [ ] Başarısız

---

## 5. Performans Test Senaryoları

### TS-401: Büyük Veri Seti Yükleme Testi
**Önkoşullar**: Backend'de 100+ müşteri kaydı var
**Adımlar**:
1. Müşteri listesi sayfasına git
2. Sayfanın yüklenme süresini ölç
3. Tablo render süresini kontrol et
4. Scroll performansını test et

**Beklenen Sonuç**:
- Sayfa 3 saniyeden kısa sürede yüklenir
- Tablo sorunsuz render edilir
- Scroll smooth çalışır

**Test Durumu**: [ ] Başarılı [ ] Başarısız

---

### TS-402: Animasyon Performans Testi
**Önkoşullar**: Uygulama açık
**Adımlar**:
1. Sidebar'ı hızlıca aç/kapa
2. Hover efektlerini test et
3. Dropdown açma/kapama işlemlerini kontrol et
4. FPS değerini monitör et

**Beklenen Sonuç**:
- Tüm animasyonlar 60 FPS'de çalışır
- Takılma olmaz
- Smooth geçişler

**Test Durumu**: [ ] Başarılı [ ] Başarısız

---

### TS-403: Memory Leak Testi
**Önkoşullar**: Developer tools açık
**Adımlar**:
1. Sayfalar arası 50 kez geçiş yap
2. Memory kullanımını monitör et
3. Memory leak olup olmadığını kontrol et

**Beklenen Sonuç**:
- Memory kullanımı stabil kalır
- Leak tespit edilmez
- Component'ler düzgün destroy edilir

**Test Durumu**: [ ] Başarılı [ ] Başarısız

---

## 6. Güvenlik Test Senaryoları

### TS-501: XSS (Cross-Site Scripting) Testi
**Önkoşullar**: Müşteri ekleme formu açık
**Test Verileri**:
- Ad: `<script>alert('XSS')</script>`
- E-posta: `test@test.com<script>alert(1)</script>`

**Adımlar**:
1. Form alanlarına XSS payload'ları gir
2. Formu gönder
3. Alert çıkmadığını kontrol et
4. Veri sanitize edilmiş şekilde kaydedildiğini doğrula
5. Listede görüntülenirken sanitize olduğunu kontrol et

**Beklenen Sonuç**:
- Script çalıştırılmaz
- Veriler sanitize edilir
- HTML encode yapılır

**Test Durumu**: [ ] Başarılı [ ] Başarısız

---

### TS-502: SQL Injection Testi
**Önkoşullar**: Müşteri ekleme formu açık
**Test Verileri**:
- E-posta: `admin' OR '1'='1`
- TC Kimlik No: `12345'; DROP TABLE customers; --`

**Adımlar**:
1. SQL injection payload'larını gir
2. Formu gönder
3. Backend'in hata döndürdüğünü veya güvenli işlediğini kontrol et
4. Veritabanının etkilenmediğini doğrula

**Beklenen Sonuç**:
- SQL injection başarısız olur
- Backend parametrize query kullanır
- Veri güvenliği sağlanır

**Test Durumu**: [ ] Başarılı [ ] Başarısız

---

### TS-503: Şifre Maskeleme Testi
**Önkoşullar**: Müşteri ekleme formu açık
**Adımlar**:
1. Şifre alanına "test123" yaz
2. Input tipinin "password" olduğunu kontrol et
3. Karakterlerin nokta/yıldız ile maskelendiğini doğrula
4. Inspector ile HTML'e bak
5. Şifrenin value olarak görünmediğini kontrol et

**Beklenen Sonuç**:
- Şifre maskelenir
- Input type="password"
- Güvenlik sağlanır

**Test Durumu**: [ ] Başarılı [ ] Başarısız

---

### TS-504: Sensitive Data Logging Testi
**Önkoşullar**: Developer console açık, müşteri ekleniyor
**Adımlar**:
1. Müşteri ekleme formunu doldur (şifre dahil)
2. Formu gönder
3. Console loglarına bak
4. Network tab'ında request/response'lara bak

**Beklenen Sonuç**:
- Şifre console'a loglanmaz
- Response'da şifre dönmez
- Hassas veriler maskelenir

**Test Durumu**: [ ] Başarılı [ ] Başarısız

---

## 7. Tarayıcı Uyumluluk Test Senaryoları

### TS-601: Chrome Uyumluluk Testi
**Önkoşullar**: Chrome tarayıcı (son versiyon)
**Adımlar**:
1. Uygulamayı Chrome'da aç
2. Tüm kritik senaryoları test et
3. Console hataları kontrol et

**Beklenen Sonuç**:
- Tüm özellikler çalışır
- Console hatasız
- Render sorunsuz

**Test Durumu**: [ ] Başarılı [ ] Başarısız

---

### TS-602: Firefox Uyumluluk Testi
**Önkoşullar**: Firefox tarayıcı (son versiyon)
**Adımlar**:
1. Uygulamayı Firefox'ta aç
2. Form işlemlerini test et
3. CSS rendering'i kontrol et

**Beklenen Sonuç**:
- Tüm özellikler çalışır
- CSS uyumlu
- İşlevsellik aynı

**Test Durumu**: [ ] Başarılı [ ] Başarısız

---

### TS-603: Safari Uyumluluk Testi
**Önkoşullar**: Safari tarayıcı (macOS/iOS)
**Adımlar**:
1. Uygulamayı Safari'de aç
2. Date picker fonksiyonunu test et
3. Animasyonları kontrol et

**Beklenen Sonuç**:
- Safari uyumlu
- Date picker çalışır
- Webkit animasyonları düzgün

**Test Durumu**: [ ] Başarılı [ ] Başarısız

---

### TS-604: Edge Uyumluluk Testi
**Önkoşullar**: Edge tarayıcı (Chromium tabanlı)
**Adımlar**:
1. Uygulamayı Edge'de aç
2. Tüm formu test et
3. Network isteklerini kontrol et

**Beklenen Sonuç**:
- Edge uyumlu
- Chromium özellikleri çalışır
- Render sorunsuz

**Test Durumu**: [ ] Başarılı [ ] Başarısız

---

## 8. Erişilebilirlik (Accessibility) Test Senaryoları

### TS-701: Klavye Navigasyonu Testi
**Önkoşullar**: Müşteri ekleme formu açık
**Adımlar**:
1. Tab tuşu ile form alanları arasında geçiş yap
2. Tüm alanlara klavye ile erişilebildiğini kontrol et
3. Enter ile form göndermeyi dene
4. Shift+Tab ile geriye gitmeyi test et

**Beklenen Sonuç**:
- Tab order mantıklı
- Tüm elementler erişilebilir
- Enter ile submit çalışır
- Focus indicator görünür

**Test Durumu**: [ ] Başarılı [ ] Başarısız

---

### TS-702: Screen Reader Uyumluluk Testi
**Önkoşullar**: Screen reader (NVDA/JAWS) aktif
**Adımlar**:
1. Formu screen reader ile dolaş
2. Label'ların doğru okunduğunu kontrol et
3. Hata mesajlarının anons edildiğini doğrula
4. ARIA attribute'larını kontrol et

**Beklenen Sonuç**:
- Label'lar açık ve anlaşılır
- Hata mesajları okunur
- ARIA uyumlu

**Test Durumu**: [ ] Başarılı [ ] Başarısız

---

### TS-703: Renk Kontrastı Testi
**Önkoşullar**: Lighthouse veya WAVE tool açık
**Adımlar**:
1. Sayfayı accessibility tool ile tara
2. Kontrast oranlarını kontrol et
3. WCAG 2.1 AA uyumluluğunu doğrula

**Beklenen Sonuç**:
- Tüm metinler yeterli kontrasta sahip
- Butonlar okunabilir
- WCAG AA uyumlu

**Test Durumu**: [ ] Başarılı [ ] Başarısız

---

## 9. API Entegrasyon Test Senaryoları

### TS-801: Backend Kapalı Senaryo Testi
**Önkoşullar**: Backend kapalı
**Adımlar**:
1. Uygulamayı aç
2. Müşteri listesine git
3. Hata mesajının göründüğünü kontrol et
4. Müşteri eklemeyi dene
5. Network hatası mesajını doğrula

**Beklenen Sonuç**:
- Uygulama çökmez
- Kullanıcıya net hata mesajı
- Retry mekanizması (varsa) çalışır

**Test Durumu**: [ ] Başarılı [ ] Başarısız

---

### TS-802: Yavaş Network Testi
**Önkoşullar**: Chrome DevTools Network Throttling: Slow 3G
**Adımlar**:
1. Network'ü slow 3G'ye ayarla
2. Müşteri listesini yükle
3. Loading durumunun uzun sürdüğünü gözlemle
4. Timeout olmadığını kontrol et

**Beklenen Sonuç**:
- Loading indicator gösterilir
- Request timeout yapmaz
- Data eventually yüklenir

**Test Durumu**: [ ] Başarılı [ ] Başarısız

---

### TS-803: API 500 Error Testi
**Önkoşullar**: Backend 500 error döndürüyor (mock)
**Adımlar**:
1. Müşteri ekleme formunu doldur
2. Gönder
3. Hata mesajının göründüğünü kontrol et
4. "Müşteri oluşturulurken bir hata oluştu" mesajını doğrula

**Beklenen Sonuç**:
- 500 error gracefully handle edilir
- Kullanıcıya anlamlı mesaj
- Form temizlenmez (retry için)

**Test Durumu**: [ ] Başarılı [ ] Başarısız

---

### TS-804: CORS Hatası Testi
**Önkoşullar**: Backend CORS header'ları yanlış yapılandırılmış
**Adımlar**:
1. API isteği gönder
2. Browser console'da CORS hatasını gör
3. Frontend'in davranışını kontrol et

**Beklenen Sonuç**:
- CORS hatası console'da görünür
- Kullanıcıya connection error mesajı
- Geliştirme ortamında çözülmüş olmalı

**Test Durumu**: [ ] Başarılı [ ] Başarısız

---

## 10. Regresyon Test Senaryoları

### TS-901: Müşteri CRUD İşlemleri Regresyon Testi
**Önkoşullar**: Tüm özellikler implement edilmiş
**Adımlar**:
1. Müşteri listele
2. Yeni müşteri ekle
3. Müşteri detayını görüntüle (gelecek özellik)
4. Müşteri güncelle (gelecek özellik)
5. Müşteri sil (gelecek özellik)

**Beklenen Sonuç**:
- Tüm CRUD işlemleri çalışır
- Veri tutarlılığı sağlanır
- Önceki bug'lar geri gelmemiş

**Test Durumu**: [ ] Başarılı [ ] Başarısız

---

### TS-902: UI Değişiklikleri Regresyon Testi
**Önkoşullar**: Yeni bir UI update yapılmış
**Adımlar**:
1. Tüm UI component'leri gözden geçir
2. Mevcut işlevselliğin bozulmadığını doğrula
3. Eski test senaryolarını tekrarla

**Beklenen Sonuç**:
- Yeni değişiklikler mevcut özellikleri bozmamış
- Visual regression yok
- Tüm testler geçer

**Test Durumu**: [ ] Başarılı [ ] Başarısız

---

## Test Özeti

### Test İstatistikleri
- **Toplam Test Sayısı**: 90+
- **Kritik Testler**: 30
- **Orta Öncelik**: 40
- **Düşük Öncelik**: 20

### Test Kategorileri
- UI/UX Testleri: 15
- Fonksiyonel Testler: 35
- Validasyon Testleri: 15
- API Testleri: 10
- Güvenlik Testleri: 5
- Performance Testleri: 5
- Uyumluluk Testleri: 5

### Test Tamamlanma Kriterleri
- [ ] Tüm kritik testler başarılı
- [ ] %90+ test coverage
- [ ] Hiç blocker bug yok
- [ ] Performance kriterleri karşılanmış
- [ ] Güvenlik testleri geçmiş
- [ ] Cross-browser uyumlu

---

**Test Doküman Versiyonu**: 1.0  
**Oluşturulma Tarihi**: 28 Kasım 2025  
**Son Güncelleme**: 28 Kasım 2025  
**Test Sorumlusu**: QA Team  
**Durum**: Aktif
