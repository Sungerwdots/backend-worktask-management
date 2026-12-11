# TaskFlow – Proje Tanıtım Dokümanı

## Amaç

TaskFlow, bir yazılım ekibindeki görevlerin ve çalışan sorumluluklarının takip edilmesi için geliştirilmiş bir REST API'dir. Proje, Node.js ile Backend Programlama eğitimi kapsamında; Express.js ile sunucu geliştirme, routing, middleware kullanımı, CRUD operasyonları ve JSON ile veri yönetimi becerilerini uygulamalı olarak göstermek amacıyla hazırlanmıştır.

## Senaryo

Bir yazılım şirketi, ekip içindeki görevleri ve çalışanların sorumluluklarını tek bir sistem üzerinden takip etmek istemektedir. Sistem; görevlerin oluşturulmasını, çalışanlara atanmasını, durumlarının izlenmesini ve önceliklendirilmesini desteklemelidir. Sistem tamamen REST API mantığında çalışır; istemciler (ör. Postman veya bir web arayüzü) JSON formatında veri gönderip alır.

## Sistem Özeti

**Temel özellikler**

- Görev oluşturma (`POST /tasks`)
- Görevleri listeleme (`GET /tasks`)
- Görev detayını görüntüleme (`GET /tasks/:id`)
- Görev güncelleme: durum, öncelik, atanan kişi vb. (`PUT /tasks/:id`)
- Görev silme (`DELETE /tasks/:id`)
- Tüm isteklerin Logger middleware'i ile kayıt altına alınması

**Veri modeli (Görev)**

| Alan        | Tür    | Açıklama                                   |
|-------------|--------|--------------------------------------------|
| id          | number | Otomatik artan benzersiz kimlik            |
| title       | string | Görev başlığı (zorunlu)                    |
| description | string | Görev açıklaması                           |
| status      | string | `todo`, `in-progress`, `completed`         |
| priority    | string | `low`, `medium`, `high`                    |
| assignee    | string | Görevin atandığı çalışan                   |
| createdAt   | string | Oluşturulma zamanı (ISO 8601)              |
| updatedAt   | string | Son güncelleme zamanı (ISO 8601)           |

**Mimari**

Proje katmanlı bir yapıda düzenlenmiştir: `routes` istekleri ilgili `controller` fonksiyonlarına yönlendirir, `controller` iş mantığını ve HTTP yanıtlarını yönetir, `model` ise verileri `data/tasks.json` dosyasından okuyup yazar. `middleware/logger.js` her isteğin method, endpoint ve zaman damgasını konsola ve `logs/requests.log` dosyasına kaydeder.

**HTTP durum kodları**

- `200 OK` – başarılı listeleme, detay, güncelleme, silme
- `201 Created` – görev başarıyla oluşturuldu
- `400 Bad Request` – başlık (title) gönderilmedi
- `404 Not Found` – görev veya endpoint bulunamadı
