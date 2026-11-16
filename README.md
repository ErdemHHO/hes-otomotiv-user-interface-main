# HES Otomotiv — Kullanıcı Arayüzü

BMW ve MINI yedek parçaları satışı yapan HES Otomotiv için geliştirilmiş kurumsal web sitesi arayüzü. [Next.js](https://nextjs.org/) App Router mimarisi üzerine inşa edilmiştir.

## İçindekiler

- [Teknoloji Yığını](#teknoloji-yığını)
- [Proje Yapısı](#proje-yapısı)
- [Başlarken](#başlarken)
- [Komutlar](#komutlar)
- [Docker ile Çalıştırma](#docker-ile-çalıştırma)
- [Öne Çıkan Özellikler](#öne-çıkan-özellikler)

## Teknoloji Yığını

| Katman | Teknoloji |
| --- | --- |
| Framework | [Next.js](https://nextjs.org/) 13 (App Router) |
| Kütüphane | [React](https://react.dev/) 18 |
| UI | Bootstrap 5, CSS Modules |
| Animasyon | [AOS](https://michalsnik.github.io/aos/) (scroll animasyonları) |
| Carousel | [React Slick](https://react-slick.neostack.com/) |
| İkonlar | [React Icons](https://react-icons.github.io/react-icons/) |

## Proje Yapısı

```
app/            → Sayfalar ve route tanımları (App Router)
components/     → Yeniden kullanılabilir React bileşenleri
lib/            → SEO ve yardımcı fonksiyonlar
styles/         → Global CSS ve tasarım değişkenleri
public/         → Statik dosyalar (görseller, favicon, vb.)
```

## Başlarken

Bağımlılıkları yükleyin:

```bash
npm install
```

Geliştirme sunucusunu başlatın:

```bash
npm run dev
```

Ardından [http://localhost:3000](http://localhost:3000) adresini tarayıcınızda açarak sonucu görebilirsiniz.

Sayfaları `app/` klasörü altındaki dosyaları düzenleyerek güncelleyebilirsiniz.

## Komutlar

| Komut | Açıklama |
| --- | --- |
| `npm run dev` | Geliştirme sunucusunu başlatır |
| `npm run build` | Production build oluşturur |
| `npm run start` | Production build'i çalıştırır |
| `npm run lint` | ESLint ile kod kontrolü yapar |

## Docker ile Çalıştırma

Proje, Docker ile de ayağa kaldırılabilir:

```bash
docker compose up --build
```

Uygulama varsayılan olarak `3000` portunda yayınlanır.

## Öne Çıkan Özellikler

- Dinamik ürün, seri ve kategori sayfaları
- Sayfa bazlı SEO metadata ve JSON-LD (Organization, Product, Breadcrumb) yapılandırması
- Otomatik oluşturulan `sitemap.xml` ve `robots.txt`
- WhatsApp üzerinden hızlı iletişim entegrasyonu
- Mobil uyumlu ürün arama ve filtreleme
