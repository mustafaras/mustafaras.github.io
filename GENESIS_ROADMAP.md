# Genesis: yol haritası ve yeni oturum prompt'u

## 1. Gerçek kent verisi neden yok?

- **İzin sorunu değil.** Bu oturumun ağ ayarı "unrestricted" (her yere açık).
- **OpenStreetMap Overpass sunucuları cevap vermedi:**
  - `overpass-api.de` her denemede bağlantıyı yarıda kesti. Sunucu, bulut çıkış IP'lerinden gelen istekleri büyük olasılıkla sınırlıyor.
  - Yedek sunucular (`overpass.kumi.systems`, `overpass.private.coffee`) kendi veritabanı hatasını döndürdü (`open64 … osm3s_osm_base`). O sunucuların veritabanı o sırada çalışmıyordu.
  - Geofabrik'in Türkiye OSM dosyasına da ulaşılamadı.
- **Erişilebilen bir kaynak buldum:** Microsoft Global ML Building Footprints (ODbL lisanslı, bina tabanları). Ankara merkezini iki dosya kapsıyor:
  - `quadkey 122101112` (23.3 MB)
  - `quadkey 122101130` (14.4 MB)
  - Bağlantılar `https://minedbuildings.z5.web.core.windows.net/global-buildings/dataset-links.csv` içinde, `Location=Turkey` satırlarında.
  - Overture Maps S3 de erişilebilir; yedek kaynak olarak kullanılabilir.
- Yani gerçek veri bir sonraki oturumda eklenebilir.

---

## 2. Premium geliştirme listesi (öncelik sırasıyla)

### A. Gerçek veri: en yüksek etki
1. **Gerçek bina yoğunluğu.** Ankara bina tabanlarından (merkezler, 39.866–39.974 K, 32.742–32.967 D) 72×45 karolu bir yoğunluk ızgarası çıkarılır ve repoya küçük bir JSON olarak gömülür. Ekrana "© Microsoft / ODbL" atfı eklenir.
2. **13–17. sahneler gerçek kenti okur:**
   - Hessian: yumuşatılmış gerçek yoğunluk, sonlu farklarla.
   - KDE: gerçek bina noktaları.
   - Huff: merkezler gerçek yoğunluk tepeleri.
   - Laplasyen: gerçek bloklu yoğunluk.
   - İşe gidiş: konutlar ve işler gerçek tepelere yerleştirilir.
3. **"Gerçek ve model" karşılaştırması.** Aynı ızgarada sentetik model ile gerçek kent arasında bir geçiş; panelde iki ızgara arasındaki hata.
4. **İkinci kent.** İzmir (fraktal makalesiyle bağlantılı), Ankara ile yan yana bir karşılaştırma sahnesi.

### B. Yeni bilimsel sahneler (kentsel mekânsal istatistik)
5. Ripley K/L fonksiyonu: nokta deseninde kümelenme, güven zarfı ile.
6. Semivariogram ve kriging: menzil, eşik ve külçe (nugget); kestirim yüzeyi.
7. Getis–Ord Gi* sıcak noktaları (LISA ile karşılaştırma).
8. GWR: yerel katsayı yüzeyleri karolarda.
9. Rank–size (Zipf) ve Bettencourt ölçekleme yasası: kentler ölçeklenirken log–log doğru.
10. Kentsel perkolasyon: eşiğe göre küme boyu dağılımı, kritik nokta.
11. Ağırlık (gravity) modeli: başlangıç–varış akış yayları.
12. Space syntax entegrasyonu: sokak ağında bütünleşme.

### C. Sinematik görüntü
13. HDR ve ACES ton eşleme, her tema için renk düzeltme (grading).
14. Gerçek gölge haritası. Şu an yalnızca kent sahnesinde gölge var; tüm karo sahnelerine genişletilir.
15. Ekran uzayında ortam gölgeleme (SSAO) ve hacimsel ışık. Kent sahnesinde güneş ışınları.
16. Hızlı kamera hareketinde hareket bulanıklığı; geçişlerde hafif renk sapması (kromatik aberasyon).
17. Kıvılcımda (spark) ve brand dot'ta ince mercek parlaması.

### D. Kamera ve geçişler
18. Anahtar karelerin düz geçişi yerine Catmull-Rom spline ile sürekli hızlı kamera; sahneye özel kamera düzenekleri.
19. Tüm sahne geçişlerinde ortak bir morf dili. Şu an yalnızca 13–18 arasında karo dalgası var; diğer geçişlere de gürültü maskeli çözülme veya GPU parçacık geçişleri eklenir.
20. Girişte sinematik siyah bant (letterbox) ve başlık kartı; sonda makalelere bağlantı veren bir bitiş kartı.

### E. Etkileşim
21. **Bölüm menüsü.** 21 sahne kartlarla gösterilir. Derin bağlantı: `#genesis=lisa` gibi bir adres doğrudan o sahneyi açar. Zaman damgalı paylaş butonu.
22. **Keşif modu.** Her sahnede parametre sürgüleri: KDE için h, Huff için β, sınıflar için δ, Chladni için (m, n).
23. Panellerde fareyle üzerine gelince açıklama; `?` tuşuyla klavye kısayolları penceresi.
24. Mobilde iki parmakla yakınlaştırma ve döndürme; dikey ekranda kamera kadrajı; güvenli alan boşlukları (safe area).

### F. Ses
25. **Veri seslendirme.** LISA kümeleri ve Moran I'dan türeyen ses; kamera açısına göre stereo konumlama.
26. İsteğe bağlı anlatım: Web Speech API ile 3 dilde sahne özeti; yazılı altyazı.
27. Mobilde sahne değişiminde hafif titreşim (haptik).

### G. Performans
28. CPU'da hesaplanan karo alanlarını (KDE, LISA permütasyonu, Laplasyen) bir Web Worker'a veya GPU'ya taşımak.
29. Dinamik çözünürlük: kare hızı düşünce DPR'yi kısmak; shader'ları önceden ısıtmak (`KHR_parallel_shader_compile`).
30. `genesis.js`'yi yalnızca film oynayacaksa yüklemek; KaTeX çıktısını sadeleştirip gzip boyutunu küçültmek.
31. Deneysel WebGPU yolu (destekleyen tarayıcılarda).

### H. Erişilebilirlik ve kalite güvencesi
32. Ekran okuyucu için sahne özetleri (aria-live); hareketi azaltma tercihinde statik poster dizisi.
33. Sekme gizlenince otomatik duraklatma (`visibilitychange`).
34. **Görsel regresyon testleri.** Her sahne × 3 tema için Playwright ekran görüntüsü ve piksel farkı; GitHub Actions'ta otomatik çalışır.
35. Panellerin kontrast denetimi (WCAG) ve klavye odak sırası.

### I. Paylaşım
36. Filmden otomatik OG videosu, GIF ve poster kareleri.
37. `prefers-reduced-data` tercihinde hafif sürüm.

---

## 3. Yeni oturumda çalıştırılacak prompt

Aşağıdaki metni yeni bir Claude Code oturumuna (mustafaras/mustafaras.github.io reposu ile) yapıştır:

````
Repo: mustafaras/mustafaras.github.io. Çalışma dalı: main'den yeni bir claude/ dalı aç.
Yanıtları Türkçe ver.

## Bağlam
Sitenin açılışında "Genesis" adlı bir WebGL2 filmi var (21 sahne, ≈74 s).
- Kaynak: tools/genesis.src.js (tek dosya IIFE; shader'lar string olarak).
- Formüller: tools/build_genesis.js (KaTeX derleme anında render edilir; \mathbb ve \mathbf kullanma, AMS/Bold fontları yok).
- Derleme: `node tools/build_genesis.js` → assets/js/genesis.js. Stiller: assets/css/genesis.css.
- index.html, tr/index.html, de/index.html dosyaları genesis.css/js'yi `?v=N` ile yükler. Her yayında N'yi artır.
- README.md'de "Opening film" bölümü var; değişiklikleri oraya işle.
- Sahneler: ORDER dizisi ve T zaman çizelgesi. 13–18. sahneler 72×45 karoluk bir CPU "land" sisteminde
  (landScene/landFrame, LF/LC dokuları). Paneller PLATES nesnesinde; metinler SCENES, NAMES/SCALE/PARAMS içinde, EN/TR/DE (L3).
- Kurallar:
  - Sentetik veri ekranda "synthetic" diye belirtilir.
  - Formüller ya makaleden/ana sayfadan aynen ya da standart tanımlardır.
  - Tema renkleri sitenin CSS değişkenlerinden canlı okunur (açık, koyu, forge/Doomsday; forge'da turuncu sinyal korunur).

## Test düzeni (önce kur)
- Yerel sunucu: repo kökünde `python3 -m http.server 8765`.
- Playwright + Chromium hazır. Tarayıcıyı `--use-gl=angle --use-angle=swiftshader --enable-unsafe-swiftshader` ile başlat.
- İnceleme modu: `http://localhost:8765/<sayfa>?genesis&gxat=<saniye>` filmi o saniyede dondurur. Hazır olunca
  `window.__gxReady === true` olur. Temayı localStorage "mrs-theme" = light|dark|forge ile ver; 1280×800 ekran görüntüsü al.
- Her değişiklikten sonra kontrol et:
  - konsol hatası yok;
  - 8 sayfa × 3 temada film açılıyor ve Esc ile kapanıyor;
  - header'daki `.genesis-magic` butonu filmi o temada yeniden oynatıyor;
  - kaydırma, ←/→, zaman çizgisi tıklaması ve boşluk tuşu çalışıyor.
- Yeni ve değişen her sahneyi koyu temada görsel olarak kontrol et; açık ve forge temasıyla, TR ve DE sayfalarıyla örnek kontrol yap.

## Görev (bu sırayla; her aşamada commit, sonunda PR)
1. GERÇEK VERİ (Ankara):
   - Microsoft Global ML Building Footprints'ten indir: dataset-links.csv içinde Location=Turkey ve quadkey 122101112 ile 122101130
     (https://minedbuildings.z5.web.core.windows.net/global-buildings/dataset-links.csv).
   - Bbox: lat 39.866–39.974, lon 32.742–32.967 (en-boy oranı 1.6, ızgaranınki gibi). Bu kutudaki bina tabanlarının merkezlerini ve alanlarını çıkar.
   - Bir Python betiği yaz (tools/fetch_city.py, tekrar çalıştırılabilir).
   - Çıktı tools/data/ankara.json olsun: 72×45 bina-alanı yoğunluk ızgarası, 140 temsilî bina noktası, toplam bina sayısı.
   - Ham veriyi repoya koyma. build_genesis.js bu JSON'u genesis.js'ye gömsün.
   - 13–17. sahneleri bu ızgaraya bağla:
     - Hessian ve gradyan: yumuşatılmış ızgaradan sonlu farklarla.
     - KDE: gerçek noktalar.
     - Huff: merkezler gerçek yoğunluk tepelerinden.
     - Laplasyen: başlangıç alanı gerçek yoğunluk.
     - İşe gidiş: konutlar ve işler gerçek tepelere yerleşsin.
   - Ekrana ve README'ye ODbL atfı ve "Ankara building footprints (Microsoft, ODbL)" notu ekle.
   - Gerçek veri yoksa sentetik modele düşen yolu koru.
2. YENİ SAHNELER: Ripley K/L (güven zarfıyla) ve Zipf/ölçekleme (log–log).
   - İkisi de gerçek Ankara verisiyle, land sisteminde, kendi geometrisi ve dikey hareketiyle.
   - Paneller ve EN/TR/DE metinleri eksiksiz olsun.
3. SİNEMATİK:
   - ACES ton eşleme ve tema başına renk düzeltme;
   - Catmull-Rom spline kamera;
   - tüm sahne geçişlerinde gürültü maskeli çözülme;
   - giriş başlık kartı ve bitiş kartı.
4. ETKİLEŞİM:
   - `#genesis=<sahne-id>` derin bağlantısı;
   - bölüm menüsü (21+ kart);
   - KDE, Huff ve sınıflar için keşif sürgüleri;
   - `?` ile kısayol penceresi;
   - sekme gizlenince duraklatma.
5. PERFORMANS VE KALİTE GÜVENCESİ:
   - KDE ve LISA permütasyonunu bir Web Worker'a taşı;
   - dinamik DPR;
   - görsel regresyon betiği (tools/qa/), her sahne × 3 tema.

Her aşamadan sonra derle, testleri çalıştır ve ekran görüntülerini göster. Asset sürümünü artır, README'yi güncelle.
Merge'ü ancak ben açıkça izin verince yap.
````
