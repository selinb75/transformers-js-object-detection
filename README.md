# Nesne Tespiti
Hugging Face ve Transformers.js kullanılarak geliştirilen, derin öğrenme tabanlı web nesne tespit uygulaması. DETR ve RT-DETR modelleri ile görsellerdeki nesnelerin tespit edilmesi, sınıflandırılması ve güven skorlarıyla görselleştirilmesi.

## Proje Hakkında

Bu proje, bilgisayarlı görü (Computer Vision) ve derin öğrenme
(Deep Learning) teknolojileri kullanılarak geliştirilen web
tabanlı bir nesne tespit uygulamasıdır.

Kullanıcı tarafından yüklenen görseller analiz edilerek
görsel içerisindeki nesneler tespit edilir. Tespit edilen
nesneler sınıf etiketleri, güven skorları (confidence scores)
ve sınırlayıcı kutular (bounding boxes) ile gösterilir.

Model çıkarım işlemleri doğrudan tarayıcı üzerinde gerçekleştirilir.

## Özellikler

- Görsel yükleme ve ön izleme
- Derin öğrenme tabanlı nesne tespiti
- Bounding box ile nesnelerin işaretlenmesi
- Nesne sınıflarının gösterilmesi
- Güven skorlarının yüzdelik olarak gösterilmesi
- Model yükleme durumunun takibi
- Görsel boyutlarının gösterilmesi
- Mobil uyumlu kullanıcı arayüzü

## Kullanılan Modeller

| Model | Hugging Face |
| --- | --- |
| DETR ResNet-50 | Xenova/detr-resnet-50 |
| RT-DETR R18 | onnx-community/rtdetr_r18vd |

- DETR: Detection Transformer
- RT-DETR: Real-Time Detection Transformer

## Kullanılan Teknolojiler

- HTML5
- CSS3
- JavaScript 
- Hugging Face
- Transformers.js
- ONNX
- Computer Vision
- Deep Learning

##Proje Yapısı

    transformers-js-object-detection/
    ├── index.html
    ├── script.js
    └── README.md

## Kurulum ve Çalıştırma

Bilgisayarınızda Node.js ve npm kurulu olmalıdır.

Proje klasöründe terminali açın ve aşağıdaki komutu çalıştırın:

```bash
npx live-server
```

Tarayıcı üzerinden uygulamaya erişebilirsiniz.



## Kullanım

1. Uygulamayı başlatın.
2. Analiz etmek istediğiniz görseli yükleyin.
3. Modelin yüklenmesini bekleyin.
4. "Nesneyi Tespit Et" butonuna tıklayın.
5. Tespit edilen nesneleri ve güven skorlarını inceleyin.

## Projenin Amacı

Bilgisayarlı görü ve derin öğrenme modellerinin web
uygulamalarına entegrasyonunu öğrenmek, önceden eğitilmiş
nesne tespit modellerini kullanmak ve model çıktılarını
görselleştirmek.
<img width="1917" height="983" alt="Ekran görüntüsü 2026-12-16 212731" src="https://github.com/user-attachments/assets/36f109e9-6be2-4489-941f-2615cb75bea7" />

**Eğitmen:**
- [Muhammet Öztürk](https://github.com/MuhammetOzturk)

**Katkı Sağlayanlar:**


- [Selin Bıçakçı](https://github.com/selinb75)
- [Semih Altınay](https://github.com/semihaltinay)
- [İbrahim Halil Soydan](https://github.com/ibrahimhalilsoydan)
- [Yusuf Koç](https://github.com/YusufKOC2022)
- [Ali Cansu](https://github.com/)
- [Rümeysa Aydın](https://github.com/)

