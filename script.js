
import { pipeline } from 'https://cdn.jsdelivr.net/npm/@huggingface/transformers@4.3.0';

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms*1000));

async function imgLoad(){
    
    let foto = document.getElementById('foto')
    let sahne = document.getElementById('sahne')
    let durum = document.getElementById('durum')
    let boyutKutu = document.getElementById('boyut')
     //dosya alanına yükleme yapmak için
        let dosya = dosyaAlani.files[0] 
        if(!dosya) return 
        foto.src=URL.createObjectURL(dosya)
        durum.textContent='Resim Yükleniyor..';
        foto.onload = function() {
          boyutKutu.textContent = `${foto.naturalWidth} x ${foto.naturalHeight}`;
          durum.textContent = 'Resim Yüklendi!';
};
        sahne.hidden=false

 }

 let dosyaAlani = document.getElementById('dosya')
 let modelDurum = document.getElementById('model-durumu')
dosyaAlani.addEventListener('change', imgLoad) //dosya alanına yükleme yapmak için

let MODEL ='Xenova/detr-resnet-50' //modeli yükledik
let dedector = null //nesne tespitini yapıcak fonk nesne tespitindeki kutu bilgisi

async function modelYukle() {
    modelDurum=document.getElementById('model-durumu')
    let modelSec=document.getElementById('model-sec')
    MODEL=modelSec.value//KULLANICININ SECİTİĞİ VALUE(iki opsion var htmlde) ALINIR İKİ MODEL OLDUGU İÇİN
    
     //İlk parametre ('object-detection'): Hangi işi yapmak istediğimizi söyler (nesne tespiti).
    //İkinci parametre (MODEL): Bu işi hangi modelle yapacağımızı söyler.
      dedector = await pipeline('object-detection', MODEL, {//nesne tespiti (object-detection) görevini çalıştırmak için MODEL değişkeninde belirttiğiniz modeli yükleyip bir detector fonksiyonu/nesnesi oluşturur.
       progress_callback: (progress) => {
    const oran = typeof progress.progress === 'number'
        ? Math.round(progress.progress <= 1 ? progress.progress * 100 : progress.progress) + '%'
        : '';
    modelDurum.textContent = `${progress.model ?? progress.name ?? MODEL} ${oran || progress.status.toUpperCase()}`;      
        // console.log(progress);
    }
});
       console.log('model yüklendi',MODEL)
       modelDurum.textContent = 'Model hazır!'
}
modelYukle()

async function nesneTespit() {
    let foto = document.getElementById('foto')
    let sahne = document.getElementById('sahne')
    let durum = document.getElementById('durum')
    let boyutKutu = document.getElementById('boyut')

    if(!dedector){
       durum.textContent="Model Yüklenmedi.."
       return
    }

    if(!foto.src || !foto.complete || foto.naturalWidth === 0){
       durum.textContent="Önce resim yükleyin!"
       return
    }

    try {
       durum.textContent="Nesne Tespit Ediliyor.."
      
       const tahminler = await dedector(foto.src)

       console.log('Tahmin sonuçları:', tahminler)
       console.log(dedector)

       await kutuCiz(tahminler)

       durum.textContent='Tespit Tamamlandı!' 

    } catch(hata) {
       console.error('Tespit hatası:', hata)
       durum.textContent='Tespit sırasında hata oluştu!'
    }
}

async function kutuCiz(tahminler) {
    const katman = document.getElementById('katman')
    const foto = document.getElementById('foto')

    if (!katman || !foto) {
        console.error('Katman veya foto elementi bulunamadı!')
        return
    }

    katman.replaceChildren()

    const xOran = foto.clientWidth / foto.naturalWidth
    const yOran = foto.clientHeight / foto.naturalHeight

    for (const tahmin of tahminler) {
        const box = tahmin.box || tahmin

        const xmin = box.xmin ?? box.left ?? 0
        const ymin = box.ymin ?? box.top ?? 0
        const xmax = box.xmax ?? (box.right ?? xmin)
        const ymax = box.ymax ?? (box.bottom ?? ymin)

        const kutu = document.createElement('div')
        kutu.className = 'kutu'
        kutu.style.left = `${xmin * xOran}px`
        kutu.style.top = `${ymin * yOran}px`
        kutu.style.width = `${Math.max(0, xmax - xmin) * xOran}px`
        kutu.style.height = `${Math.max(0, ymax - ymin) * yOran}px`

        const etiket = document.createElement('span')
        etiket.textContent = `${tahmin.label} (%${(tahmin.score * 100).toFixed(1)})`

        kutu.appendChild(etiket)
        katman.appendChild(kutu)
    }
}

let tespitButon = document.getElementById('tespit')

if (tespitButon) {
    tespitButon.addEventListener('click', nesneTespit)
} else {
    console.error('Tespit butonu bulunamadı!')
}
