// scripts/myscript.js

// 1. Değişken Tanımlamaları
const quizData = [
  {
    soru: "Hangi renk paleti seni yansıtır?",
    secenekler: ["Pastel Tonlar", "Canlı ve Parlak", "Siyah ve Koyu"],
    cevap: "",
  },
  {
    soru: "Giyim tarzını nasıl tanımlarsın?",
    secenekler: ["Rahat ve Spor", "Klasik ve Şık", "Bohem ve Özgür"],
    cevap: "",
  },
];

let mevcutSoru = 0;

// 2. Fonksiyonlar
function quiziBaslat() {
  const container = document.getElementById("quiz-container");
  const startBtn = document.getElementById("quiz-start-btn");

  startBtn.classList.add("hidden"); // Başlat butonunu gizle
  container.classList.remove("hidden"); // Quiz alanını göster
  soruGoster();
}

function soruGoster() {
  const container = document.getElementById("quiz-container");
  const data = quizData[mevcutSoru];

  container.innerHTML = `
        <h3>${data.soru}</h3>
        <div class="options">
            ${data.secenekler
              .map(
                (secenek) =>
                  `<button onclick="cevapla('${secenek}')">${secenek}</button>`,
              )
              .join("")}
        </div>
    `;
}

function cevapla(secim) {
  quizData[mevcutSoru].cevap = secim;
  mevcutSoru++;

  if (mevcutSoru < quizData.length) {
    soruGoster();
  } else {
    sonucGoster();
  }
}

function sonucGoster() {
  const container = document.getElementById("quiz-container");
  container.innerHTML = `
        <h3>Harika! Senin tarzın: Minimalist ve Modern.</h3>
        <p>Sana özel seçtiğimiz ürünlere bakmak ister misin?</p>
        <a href="pages/urunler.html" class="btn">Ürünleri Gör</a>
    `;
}

// 3. Olay İzleyiciler (Event Listeners)
document
  .getElementById("quiz-start-btn")
  .addEventListener("click", quiziBaslat);

// scripts/myscript.js

document.addEventListener("DOMContentLoaded", function () {

// scripts/myscript.js

// 1. Ürünü hafızaya ekleyen fonksiyon
function sepeteGonder(ad, fiyat) {
    // Mevcut sepeti al, yoksa boş dizi oluştur
    let sepet = JSON.parse(localStorage.getItem('yeniSepet')) || [];
    
    // Yeni ürünü listeye ekle
    sepet.push({ urunAd: ad, urunFiyat: fiyat });
    
    // Hafızayı güncelle
    localStorage.setItem('yeniSepet', JSON.stringify(sepet));
    
    alert(ad + " sepete eklendi!");
    
    // Klasör yapına göre yönlendirme (Aynı klasördelerse direkt yazılır)
    window.location.href = "sepet.html";
}

// 2. Sepet sayfasını dolduran bölüm
window.onload = function() {
    const sepetAlani = document.getElementById('cart-items');
    const toplamAlani = document.getElementById('total-price');

    if (sepetAlani) {
        let sepet = JSON.parse(localStorage.getItem('yeniSepet')) || [];
        let toplam = 0;

        if (sepet.length > 0) {
            sepetAlani.innerHTML = ""; 
            sepet.forEach(function(urun) {
                sepetAlani.innerHTML += "<p>" + urun.urunAd + " - " + urun.urunFiyat + " TL</p>";
                toplam += urun.urunFiyat;
            });
            if (toplamAlani) toplamAlani.innerText = toplam + " TL";
        }
    }
}});