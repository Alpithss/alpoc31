# VIP Spa & Wellness — Tanıtım Sitesi

Meşru bir spa & wellness işletmesi için tek sayfalık, statik tanıtım sitesi.
Kurulum gerektirmez; saf HTML + CSS + JavaScript.

## Hizmetler

- Masaj terapileri (klasik, aromaterapi, sıcak taş)
- Türk hamamı (kese & köpük)
- Sauna & buhar odası
- Profesyonel cilt bakımı
- VIP paketler

## Yerelde Çalıştırma

Herhangi bir statik sunucu yeterli. Birini seçin:

```bash
# Node.js ile (önerilen)
npx serve .

# veya Python ile
python3 -m http.server 8000
```

Ardından tarayıcıda açın:

- Node: http://localhost:3000
- Python: http://localhost:8000

## Dosyalar

| Dosya        | Açıklama                              |
|--------------|---------------------------------------|
| `index.html` | Tek sayfa yapı: hero, hizmetler, fiyatlar, hakkımızda, randevu formu |
| `styles.css` | Mor + siyah VIP teması, responsive tasarım |
| `script.js`  | Mobil menü ve randevu formu (şimdilik konsola loglar) |

## Sonraki Adımlar

- Randevu formunu gerçek bir backend'e veya e-posta servisine bağlama
- Mistral API ile müşteri sorularını yanıtlayan bir sohbet asistanı ekleme
- Gerçek iletişim bilgileri ve fotoğraflar ile özelleştirme
