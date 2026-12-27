# Bizim Köyün Muhtarı — tasarım ve öğrenme notları

## Müfredat kapsamı

Tek sınıf düzeyi **7. sınıf**. Üç mahalle, Türkiye Yüzyılı Maarif Modeli'ndeki “Sayılar ve Nicelikler (2)” temasındaki öğrenme çıktılarının sırasını izler:

| Mahalle | Bölümler | Konu | Öğrenme çıktısı |
| --- | --- | --- | --- |
| Meydan Mahallesi | 1–4 | Oran, birim oran ve birim fiyat | MAT.7.1.5 |
| Zeytinlik Yolu | 5–8 | İki durumun doğru orantılı olup olmadığını yorumlama | MAT.7.1.6 |
| Sahil Mahallesi | 9–12 | Doğru orantı ve yüzde problemleri | MAT.7.1.7 |

Örnek etkileşimler: (1) esnafın iki ürün paketinin kilogram fiyatını kıyaslama, MAT.7.1.5; (2) farklı sayıda fidan için kullanılan suyun birim başına sabit kalıp kalmadığını yorumlama, MAT.7.1.6; (3) köy bütçesinin yüzde artış/azalış sonrası değerini bulma, MAT.7.1.7. Her mahallede yalnızca eşleştirilen çıktı soruları seçilir. Ön bilgi olarak kesir ve ondalıklar kullanılabilir, ama ayrı bir kesir ünitesi açılmaz.

## Soru havuzu

Toplam **306 soru** vardır: oran konusunda 113, orantılılıkta 82 ve yüzde konusunda 111 soru. Her soruda dört seçenek bulunur. Sorular her turda havuzdan tekrarsız, rastgele seçilir; alt havuz bitince yeni turda yeniden seçilebilir. Sorular kopyalanmış kaynak sorular değildir; senaryoları ve sayıları yeniden yazılmıştır.

## Puan ve hamle kuralı

Oyuncu ve rakip aynı 100 puanlık destek ölçeğini paylaşır. Bölüm başında taraflarda 50'şer destek puanı vardır. Kolay, orta ve zor sorular sırasıyla 8, 14 ve 20 puanı rakipten oyuncuya aktarır. İpucu kullanıldıysa kazanılabilecek destek puanı yüzde 25 azaltılır. Yanlış cevapta 5 puan oyuncudan rakibe geçer; rakip için hamle uygulanmaz. Oyuncu desteği sıfıra inerse adaylığı reddedilir, o bölüm yeniden başlatılabilir. Rakip desteği sıfıra inince bölüm tamamlanır. “Kampanya puanı”, doğru cevaplarla aktarılan puanların toplamıdır.

İpucu bir sayısal işlem veya ara sonuç vermez. Oran sorusunda nicelikleri aynı birimde karşılaştırmayı, orantı sorusunda birim başına ilişkinin sabitliğini, yüzde sorusunda bütünü ve değişim yönünü belirlemeyi hatırlatır. İkinci yanlış yanıtta işlem çözümü açılır; hamle yapılmaz. Vazgeçme soruyu kapatır; o soruya bağlı destek değişikliği olmaz.

## Kayıt ve kontroller

Oyun ilerlemesi `bizim-koyun-muhtari.v3` anahtarına otomatik kaydedilir. Eski `v2` kaydı bulunursa ad, karakter, mod, tamamlanan bölümler ve puan taşınır; destek durumu yeni kurala göre başlatılır. Sıfırlama onayı yalnızca bu oyunun ilerleme kayıtlarını siler; reddedilirse kayıt aynen kalır. Ses ve görünüm tercihleri ayrı anahtarda tutulur. Tarayıcı yerel kaydı kapalı olsa da açık oturumda oyun devam eder.

## Kaynaklar ve görseller

- [MEB Türkiye Yüzyılı Maarif Modeli — Ortaokul Matematik, 7. sınıf “Sayılar ve Nicelikler (2)”](https://tymm.meb.gov.tr/ortaokul-matematik-dersi/unite/464?kod=OB8)
- [MEB ortaokul matematik dersi programı](https://tymm.meb.gov.tr/ogretim-programlari/ders/ortaokul-matematik-dersi)
- [EBA Matematik kaynak portalı](https://matematik.eba.gov.tr/)

MEB programı öğrenme çıktılarının kodu ve sırasını belirledi. EBA materyalleri, birim fiyat, oran tablosu, orantılılık ve yüzde senaryolarının kapsamını gözden geçirmek için kullanıldı. İçerik görselleri bu projeye özgü piksel çizimleridir; dışarıdan lisanslı görsel eklenmedi. Arka plan müziği kullanıcının sağladığı Oğuz Yılmaz – Muhtar Emmi kaydıdır.

Öğrenme defterinde yanıt ve çözüm açılır. Tekrar filtresi ipucu kullanılan, yanlış biten veya yanlış yanıttan sonra bırakılan soruları gösterir. Eski kayıtlarda yalnızca daha önce saklanan yanıt gösterilir.

Her konu ve zorluk grubunda soru türleri dengeli sırayla seçilir. Her gruptaki 16–18 kalıp birer kez kullanıldıktan sonra yeni tur açılır. Tek örnekli kalıplar sonraki turda tekrar edebilir. Sayısal varyantlar toplam soru sayısına dahildir.

74 ayrı senaryo ve 9 belge okuma sorusu eklendi. Seçici, yeterli alternatif kaldığı sürece son beş sorunun türlerini bekletir. Belge sorularının verileri öğrenme defterinde çözümle birlikte saklanır.
