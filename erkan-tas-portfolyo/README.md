# Erkan Taş — Kişisel Portföy Sitesi

Bu proje HTML5, CSS3, Bootstrap 5 ve JavaScript (vanilla) kullanılarak
sıfırdan hazırlanmış, 3 ana sayfa + giriş/kayıt sayfalarından oluşan
responsive bir kişisel portföy sitesidir.

## 1) Dosya Yapısı

```
site/
├── index.html          → Ana Sayfa (Hero, istatistikler, öne çıkanlar)
├── hakkimda.html        → Hakkımda, Eğitim, Sertifikalar, Yetkinlikler, Diller
├── projeler.html        → Projeler, Deneyim, İletişim formu
├── login.html            → Giriş Yap sayfası
├── register.html         → Kayıt Ol sayfası
├── robots.txt / sitemap.xml → SEO dosyaları
└── assets/
    ├── css/style.css     → Tüm tasarım (renkler, tipografi, bileşenler)
    ├── js/main.js         → Navbar, arama, sayaçlar, animasyonlar
    ├── js/auth.js         → Giriş/Kayıt mantığı (localStorage)
    ├── img/               → Fotoğraflarınızı buraya koyacaksınız
    └── cv/                → CV PDF dosyanızı buraya koyacaksınız
```

Neden bu şekilde ayırdık?
- **HTML** → içerik (ne gösterilecek)
- **CSS (style.css)** → görünüm (nasıl görünecek)
- **JS (main.js / auth.js)** → davranış (tıklayınca, kaydırınca ne olacak)

Bu üçünü ayrı tutmak, gerçek projelerde standarttır ve kodun okunmasını/
bakımını çok kolaylaştırır.

## 2) Tasarım Mantığı

Renk paleti ve tipografi `assets/css/style.css` dosyasının en üstünde
`:root { ... }` içinde **CSS değişkenleri (variables)** olarak tanımlı:

```css
:root{
  --ink: #0B1E3D;       /* koyu lacivert */
  --gold: #C9A24B;      /* mühür/diplomasi vurgusu */
  --teal: #1FB6A6;      /* teknoloji vurgusu */
  ...
}
```

Bir rengi tüm sitede değiştirmek istediğinizde tek bir satırı
güncellemeniz yeterli — her yerde otomatik değişir. Bu, "hardcoded"
(her yere elle yazılmış) renklerden çok daha sürdürülebilir bir yöntemdir.

İmza tasarım öğesi: Hero bölümündeki dönen **"mühür" (seal) rozeti** —
pasaport mührü/diploma mührü hissi vererek "Siyaset Bilimi" ile
"kod" temasını birleştiriyor.

## 3) Bootstrap 5 Nasıl Kullanıldı?

Bootstrap; grid sistemi (`row`, `col-*`), navbar, buton ve form
bileşenlerini hazır CSS sınıflarıyla sunar. Biz üstüne kendi
`style.css` dosyamızla özel bir görünüm giydirdik. Örneğin:

```html
<div class="row g-4">
  <div class="col-md-4">...</div>
  <div class="col-md-4">...</div>
  <div class="col-md-4">...</div>
</div>
```
Bu kod, ekran genişse 3 sütun, mobilde ise alt alta (responsive)
gösterir — Bootstrap'in grid sistemi bunu otomatik yapar.

## 4) JavaScript ile Neler Yapıldı?

`assets/js/main.js` içinde:
- **Scroll Reveal:** Sayfa kaydırıldıkça elemanlar belirir (`IntersectionObserver`)
- **Sayaç animasyonu:** `data-count="7"` yazan elemanlar 0'dan 7'ye sayar
- **Yazı yazma efekti (typing):** Hero'daki unvan satırı harf harf yazılır
- **Site içi arama:** Navbar'daki arama kutusu, sabit bir `searchIndex`
  dizisinde anlık filtreleme yapar
- **Aktif navbar linki:** Bulunduğunuz sayfaya göre menüde vurgu yapılır

`assets/js/auth.js` içinde:
- **AuthStore** adlı bir nesne, `localStorage` kullanarak kullanıcıları
  ve oturum bilgisini tarayıcıda saklar.
- `register()` → yeni kullanıcı ekler
- `login()` → e-posta/şifre eşleşirse oturum açar
- `logout()` → oturumu siler
- Navbar'daki `authSlot` alanı, oturum açıksa isminizi ve "Çıkış Yap"
  butonunu, açık değilse "Giriş Yap" / "Kayıt Ol" butonlarını gösterir.

> ⚠️ **Önemli:** Bu giriş/kayıt sistemi sadece **öğretim amaçlıdır**.
> Şifreler tarayıcıda düz metin olarak saklanır, bu yüzden gerçek bir
> üye sisteminde **kesinlikle** kullanılmamalıdır. Gerçek bir sistemde
> şifreler bir sunucuda (backend) hash'lenerek (örn. bcrypt) ve bir
> veritabanında saklanır. Bunu öğrenmek isterseniz bir sonraki adım
> Node.js + Express + bir veritabanı (MongoDB/PostgreSQL) olur.

## 5) Kişiselleştirme — Yapmanız Gerekenler

1. **Fotoğraf ekleme:** `assets/img/profile.jpg` olarak kendi
   fotoğrafınızı ekleyin. `index.html` ve `hakkimda.html` içinde
   yorum satırı (`<!-- -->`) içine alınmış `.hero-photo-frame` bloğunu
   bulup yorumdan çıkarın, `.seal` bloğunu silin/yorumlayın.
2. **CV ekleme:** `assets/cv/erkan-tas-cv.pdf` olarak PDF CV'nizi
   ekleyin (dosya adı `index.html` içindeki `href` ile aynı olmalı).
3. **İletişim bilgileri:** E-posta, LinkedIn, GitHub gibi bağlantıları
   her sayfanın altbilgisinde (`footer`) ve `projeler.html` içindeki
   iletişim bölümünde güncelleyin.
4. **Metinleri güncelleme:** Sertifika, proje veya deneyim eklemek
   için ilgili `<div class="cert-card">`, `<div class="project-card">`
   veya `<div class="timeline-item">` bloklarını kopyalayıp
   içeriğini değiştirmeniz yeterli.

## 6) Siteyi Yayınlama (Ücretsiz)

En kolay yol **GitHub Pages**:
1. GitHub'da yeni bir repo oluşturun.
2. Bu klasördeki tüm dosyaları repoya yükleyin.
3. Repo ayarlarından **Settings → Pages → Branch: main** seçin.
4. Birkaç dakika sonra siteniz `https://kullaniciadi.github.io/repo-adi`
   adresinde yayında olur.

## 7) Sırada Ne Var? (Öğrenme Yol Haritası)

1. Şu an: Statik site + tarayıcı taraflı sahte giriş sistemi ✅
2. Sonraki adım: Bir **backend** (Node.js/Express veya Python/Flask)
   ile gerçek kullanıcı kaydı ve giriş sistemi
3. Ardından: Bir **veritabanı** (PostgreSQL/MongoDB) bağlama
4. Son: Siteyi bir sunucuya (Vercel, Render, Railway) deploy etme

İsterseniz bu adımlardan istediğiniz birini birlikte, adım adım
kod yazarak ilerleyebiliriz.
