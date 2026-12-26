(function () {
  "use strict";
  const bank = { ratio: { easy: [], medium: [], hard: [] }, proportionality: { easy: [], medium: [], hard: [] }, percent: { easy: [], medium: [], hard: [] } };
  const contexts = ["zeytin", "mandalina", "incir", "domates", "badem", "üzüm", "nar", "enginar"];
  const number = function (n) { return new Intl.NumberFormat("tr-TR", { maximumFractionDigits: 2 }).format(n); };
  const gcd = function (a, b) { a = Math.abs(a); b = Math.abs(b); while (b) { const t = a % b; a = b; b = t; } return a || 1; };
  function add(topic, level, prompt, answer, choices, hint, solution) {
    const list = bank[topic][level];
    const id = ({ratio:"R", proportionality:"O", percent:"Y"})[topic] + level.charAt(0).toUpperCase() + String(list.length + 1).padStart(2, "0");
    const unique = Array.from(new Set(choices));
    while (unique.length < 4) unique.push("Başka bir sonuç: " + (unique.length + 2));
    list.push({ id: id, topic: topic, level: level, prompt: prompt.charAt(0).toLocaleUpperCase("tr-TR") + prompt.slice(1), answer: answer, choices: unique.slice(0, 4), hint: hint, solution: solution });
  }
  function numericChoices(answer, suffix, alt) {
    const values = [answer].concat(alt || [answer + 4, Math.max(0, answer - 3), answer * 2 + 1]);
    const out = [];
    values.forEach(function (v) { const s = number(v) + (suffix || ""); if (out.indexOf(s) < 0) out.push(s); });
    let k = 1; while (out.length < 4) { const s = number(answer + k * 7) + (suffix || ""); if (out.indexOf(s) < 0) out.push(s); k++; }
    return out;
  }
  const ratioContexts = ["kooperatifte", "zeytinlikte", "köy pazarında", "fidanlıkta", "iskelede", "köy mutfağında", "meydanda", "üretici birliğinde"];
  for (let i = 0; i < 24; i++) {
    const a = 6 + (i % 4) * 3 + Math.floor(i / 12) * 2;
    const b = 9 + (i % 3) * 3 + Math.floor(i / 6) * 2;
    const d = gcd(a, b), x = a / d, y = b / d, answer = x + ":" + y;
    const choices = [answer, (x === y ? (x+2) + ":" + y : y + ":" + x), (x + 1) + ":" + y, x + ":" + (y + 1)];
    add("ratio", "easy", ratioContexts[i % 8] + " " + a + " kasa zeytin ve " + b + " kasa incir var. Zeytin miktarının incir miktarına oranı en sade hâliyle nedir?", answer, choices, "Oranı soruda verilen sırayla yaz. Sonra iki nicelikte ortak olan çarpanı düşün.", a + ":" + b + " oranının iki terimini de " + d + " sayısına böleriz: " + a + " ÷ " + d + " : " + b + " ÷ " + d + " = " + answer + ".");
  }
  for (let i = 0; i < 24; i++) {
    const qty = 2 + (i % 7), unit = 9 + (Math.floor(i / 7) * 5) + (i % 3) * 2, total = qty * unit;
    const answer = unit;
    add("ratio", "medium", ratioContexts[i % 8] + " " + qty + " kg " + contexts[i % 8] + " toplam " + number(total) + " ₺ tuttu. Aynı fiyattan 1 kg için birim fiyat kaç liradır?", number(answer) + " ₺/kg", numericChoices(answer, " ₺/kg", [answer + 5, Math.max(1, answer - 4), answer * 2]), "Birim oran, toplam fiyatı karşılaştırılan kilogram sayısına göre ifade eder. Bir kilogramı ayrı düşün.", number(total) + " ₺ toplamı " + qty + " eşit kilogram birimine karşılık gelir. Birim fiyat " + number(total) + " ÷ " + qty + " = " + number(answer) + " ₺/kg olur.");
  }
  for (let i = 0; i < 24; i++) {
    const qa = 2 + (i % 5), qb = 3 + ((i * 2) % 6), ra = 18 + (i % 7) * 3, rb = 16 + ((i * 3) % 8) * 2;
    const priceA = ra, priceB = rb + ((priceA === rb) ? 5 : 0), label = priceA < priceB ? "A" : "B";
    const ans = label + " ürünü daha hesaplıdır.";
    const opts = [ans, (label === "A" ? "B" : "A") + " ürünü daha hesaplıdır.", "İki ürünün kilogram fiyatı aynıdır.", "Paket miktarları farklı olduğu için karşılaştırma yapılamaz."];
    const totalA = qa * priceA, totalB = qb * priceB;
    add("ratio", "hard", "A seçeneğinde " + qa + " kg " + contexts[i % 8] + " " + number(totalA) + " ₺, B seçeneğinde " + qb + " kg " + contexts[(i + 3) % 8] + " " + number(totalB) + " ₺. Kilogram fiyatlarına göre hangi seçenek daha hesaplıdır?", ans, opts, "Toplam tutarları doğrudan kıyaslama; miktarları da hesaba katarak ikisini aynı birime getir.", "A seçeneği: " + number(totalA) + " ÷ " + qa + " = " + number(priceA) + " ₺/kg. B seçeneği: " + number(totalB) + " ÷ " + qb + " = " + number(priceB) + " ₺/kg. Daha düşük birim fiyat " + label + " seçeneğindedir.");
  }

  const services = ["fidan", "zeytin kasası", "su bidonu", "pazar filesi", "çöp torbası", "somun ekmek", "kitap kolisi", "kaldırım taşı"];
  for (let i = 0; i < 24; i++) {
    const x1 = 2 + (i % 6), unit = 4 + (i % 5), x2 = x1 * (2 + (i % 3));
    const yes = i % 2 === 0, y1 = x1 * unit, y2 = yes ? x2 * unit : x2 * unit + 2 + (i % 4);
    const answer = yes ? "Orantılı; birim başına miktar aynı kalıyor." : "Orantılı değil; birim başına miktar değişiyor.";
    const choices = ["Orantılı; birim başına miktar aynı kalıyor.", "Orantılı değil; birim başına miktar değişiyor.", "Orantılı; yalnızca toplam değer artıyor.", "Orantılı değil; iki niceliğin sayıları farklı."];
    add("proportionality", "easy", "" + x1 + " " + services[i % 8] + " için " + y1 + " birim kaynak kullanılıyor; " + x2 + " " + services[i % 8] + " için " + y2 + " birim kaynak gerekiyor. İki nicelik doğru orantılı mıdır?", answer, choices, "Her durumu kendi birim miktarıyla karşılaştır. Yalnızca artıp azalmaları değil, çarpımsal ilişkinin korunup korunmadığını düşün.", yes ? y1 + " ÷ " + x1 + " = " + unit + " ve " + y2 + " ÷ " + x2 + " = " + unit + ". Birim oran değişmediği için durumlar doğru orantılıdır." : y1 + " ÷ " + x1 + " = " + unit + ", ancak " + y2 + " ÷ " + x2 + " aynı değeri vermez. Birim oran sabit kalmadığı için durumlar doğru orantılı değildir.");
  }
  for (let i = 0; i < 24; i++) {
    const x1 = 2 + (i % 7), rate = 6 + (i % 5) * 2 + Math.floor(i / 8), x2 = x1 * (2 + (i % 3)), x3 = x2 + x1;
    const y1 = x1 * rate, y2 = x2 * rate, y3 = x3 * rate;
    const proportional = i % 3 !== 0;
    const finalY = proportional ? y3 : y3 + 3;
    const answer = proportional ? "Orantılı" : "Orantılı değil";
    const choices = ["Orantılı", "Orantılı değil", "Karar vermek için niceliklerin toplamı gerekir", "Sadece ilk iki değer karşılaştırılabilir"];
    const solution = proportional ? y1 + " ÷ " + x1 + " = " + rate + ", " + y2 + " ÷ " + x2 + " = " + rate + " ve " + finalY + " ÷ " + x3 + " = " + rate + ". Birim oran sabit, ilişki doğru orantılıdır." : y1 + " ÷ " + x1 + " = " + rate + ", " + y2 + " ÷ " + x2 + " = " + rate + ", ancak " + finalY + " ÷ " + x3 + " farklı çıkar. Bu nedenle ilişki doğru orantılı değildir.";
    add("proportionality", "medium", "Bir üretim tablosunda " + x1 + " saat için " + y1 + " ürün, " + x2 + " saat için " + y2 + " ürün, " + x3 + " saat için " + finalY + " ürün kaydediliyor. Saat ile ürün sayısı arasında doğru orantı var mıdır?", answer, choices, "Her satırda ürün sayısını saate bölerek birim oranları karşılaştır. Tüm satırlar aynı çarpımsal ilişkiyi vermeli.", solution);
  }
  for (let i = 0; i < 24; i++) {
    const aUnit = 3 + (i % 5), aRate = 4 + (i % 4), aStart = i % 3 === 0 ? 12 : 0;
    const bUnit = 2 + ((i + 2) % 5), bRate = 5 + ((i * 2) % 4), bStart = i % 3 === 1 ? 10 : 0;
    const a1 = aUnit * aRate + aStart, a2 = aUnit * 2 * aRate + aStart;
    const b1 = bUnit * bRate + bStart, b2 = bUnit * 2 * bRate + bStart;
    const aProp = aStart === 0, bProp = bStart === 0;
    let answer = "Hiçbiri"; if (aProp && bProp) answer = "A ve B"; else if (aProp) answer = "Yalnız A"; else if (bProp) answer = "Yalnız B";
    const opts = ["A ve B", "Yalnız A", "Yalnız B", "Hiçbiri"];
    add("proportionality", "hard", "İki hizmette sayı ile çıktı ilişkisi karşılaştırılıyor. A: " + aUnit + " görevli " + a1 + " paket, " + (aUnit * 2) + " görevli " + a2 + " paket hazırlıyor. B: " + bUnit + " görevli " + b1 + " fidan, " + (bUnit * 2) + " görevli " + b2 + " fidan dikiyor. Hangi hizmette sayı ile çıktı doğru orantılıdır?", answer, opts, "Her hizmette çıktı/görevli oranını iki durumda karşılaştır. Başlangıçta eklenen sabit bir miktar varsa oran aynı kalmayabilir.", "A hizmetinde görevli başına çıktı " + (aStart === 0 ? "her iki durumda da " + aRate + "" : a1 + " ÷ " + aUnit + " ile " + a2 + " ÷ " + (aUnit * 2) + " aynı değildir") + ". B hizmetinde görevli başına çıktı " + (bStart === 0 ? "her iki durumda da " + bRate + "" : b1 + " ÷ " + bUnit + " ile " + b2 + " ÷ " + (bUnit * 2) + " aynı değildir") + ". Bu nedenle doğru seçenek " + answer + " olur.");
  }

  const percentContexts = ["köy kütüphanesinde", "üretici birliğinde", "mahalle toplantısında", "fidanlıkta", "sahil temizliğinde", "kooperatifte", "köy okulunda", "pazar araştırmasında"];
  const rates = [10, 20, 25, 30, 40, 50, 60, 75];
  for (let i = 0; i < 24; i++) {
    const whole = 80 + (i % 8) * 40 + Math.floor(i / 8) * 20, pct = rates[(i * 3) % rates.length], result = whole * pct / 100;
    add("percent", "easy", percentContexts[i % 8] + " " + whole + " katılımcı var. Öneriye destek oranı %" + pct + " olduğuna göre kaç kişi öneriyi destekliyor?", number(result) + " kişi", numericChoices(result, " kişi", [result + 8, Math.max(0, result - 6), whole - result]), "Yüzde, bütünün 100 eş parçaya ayrıldığını anlatır. Soruda verilen bütünün kaç eş parçasının istendiğini belirle.", whole + " × " + pct + " ÷ 100 = " + number(result) + ". Öneriyi " + number(result) + " kişi destekliyor.");
  }
  for (let i = 0; i < 24; i++) {
    const pct = [20, 25, 30, 40, 50, 60][i % 6], whole = 120 + (i % 4) * 80 + Math.floor(i / 6) * 40, part = whole * pct / 100;
    if (i % 2 === 0) {
      add("percent", "medium", "Yeni su deposunu destekleyen " + number(part) + " hane, mahalledeki tüm hanelerin yüzde " + pct + " kadarını oluşturuyor. Mahallede kaç hane vardır?", number(whole) + " hane", numericChoices(whole, " hane", [whole + 40, Math.max(20, whole - 40), part * 2]), "Verilen hane sayısının bütünün hangi payına karşılık geldiğini düşün. Bu paydan bütüne nasıl ulaşabilirsin?", "%" + pct + " oranı " + pct + "/100’dür. Bütün hane sayısı " + number(part) + " ÷ (" + pct + "/100) = " + number(whole) + " olur.");
    } else {
      const compared = Math.round(whole * pct / 100);
      add("percent", "medium", "" + number(compared) + " seçmen, " + number(whole) + " seçmenin yüzde kaçıdır?", "%" + number(pct), ["%" + number(pct), "%" + number(Math.max(5, pct - 10)), "%" + number(Math.min(95, pct + 15)), "%" + number(100 - pct)], "Karşılaştırılan miktarı bütünün tamamıyla ilişkilendir. Yüzde, bu ilişkinin 100 eş parçadaki karşılığıdır.", number(compared) + " ÷ " + number(whole) + " = " + number(pct / 100) + ". Bu oranı 100 ile çarptığımızda %" + number(pct) + " elde edilir.");
    }
  }
  for (let i = 0; i < 24; i++) {
    const base = 160 + (i % 6) * 40 + Math.floor(i / 6) * 20, pct = [12.5, 15, 20, 25, 30, 40][i % 6], increase = i % 2 === 0, part = base * pct / 100, final = increase ? base + part : base - part;
    const word = increase ? "artırılıyor" : "azaltılıyor";
    add("percent", "hard", "Bir köy projesinin " + number(base) + " ₺ tutarındaki bütçesi %" + number(pct) + " oranında " + word + ". Yeni bütçe kaç liradır?", number(final) + " ₺", numericChoices(final, " ₺", [base, increase ? base - part : base + part, final + 20]), "Önce değişimin başlangıç bütçesinin yüzde kaçı olduğunu ve artış mı azalış mı istendiğini ayırt et. Son bütçeyi başlangıç değeriyle karşılaştır.", "Değişim miktarı: " + number(base) + " × " + number(pct) + " ÷ 100 = " + number(part) + " ₺. Bütçe " + number(base) + " ₺ " + (increase ? "+" : "−") + " " + number(part) + " ₺ = " + number(final) + " ₺ olur.");
  }
  const villageQuestions = [
  [
    "ratio",
    "easy",
    "Terzi, bir yeleğe 3 küçük ve 2 büyük düğme dikiyor. Küçük düğme sayısının tüm düğme sayısına oranı nedir?",
    "3:5",
    "2:5",
    "3:2",
    "5:3",
    "Karşılaştırmanın ikinci niceliğine hangi düğmeler giriyor?",
    "Toplam 5 düğmenin 3 tanesi küçüktür. Oran 3:5 olur."
  ],
  [
    "ratio",
    "medium",
    "Köy minibüsü 45 dakikada 30 km gidiyor. Ortalama hızı saatte kaç kilometredir?",
    "40 km/sa",
    "20 km/sa",
    "45 km/sa",
    "60 km/sa",
    "Süreyi saate çevirebilir veya yolu eşit süre dilimlerine ayırabilirsin.",
    "15 dakikada ortalama 10 km yol alır. Bir saatte dört kez bu kadar, yani 40 km yol alır."
  ],
  [
    "ratio",
    "hard",
    "Bir tezgahta 750 g bal 150 ₺, diğerinde 1 kg bal 180 ₺. Bir kilogram bal için ucuz tezgâhı seçen biri kaç lira tasarruf eder?",
    "20 ₺",
    "30 ₺",
    "50 ₺",
    "75 ₺",
    "İki etiketi karşılaştırmadan önce eşit miktarda bal düşün.",
    "İlk tezgahta 250 g bal 50 ₺, dolayısıyla 1 kg bal 200 ₺ tutar. Diğer tezgahta tasarruf 200 − 180 = 20 ₺ olur."
  ],
  [
    "proportionality",
    "easy",
    "Fırında her somun ekmek aynı fiyata satılıyor. Ek ücret alınmıyor. Somun sayısı üç katına çıkarsa toplam ödeme nasıl değişir?",
    "Üç katına çıkar.",
    "Üç lira artar.",
    "Aynı kalır.",
    "Dokuz katına çıkar.",
    "Sepeti, içeriği aynı olan gruplar hâlinde düşün.",
    "Her grup aynı tutarı gerektirir. Üç eşit grubun toplam tutarı da üç katına çıkar."
  ],
  [
    "proportionality",
    "medium",
    "Bir kargo firması her gönderide sabit 20 ₺ ve her kilogram için 5 ₺ alıyor. Paket kütlesi ile ödenen tutar doğru orantılı mıdır?",
    "Hayır, kilogram başına toplam ücret değişir.",
    "Evet, her kilogram ücretlidir.",
    "Evet, ücret hep artar.",
    "Hayır, ağır paket daha az tutar.",
    "Açılış ücretinin hafif ve ağır paketlerin birim fiyatına etkisini düşün.",
    "1 kg için 25 ₺, 2 kg için 30 ₺ ödenir. Kütle iki katına çıktığında tutar iki katına çıkmaz."
  ],
  [
    "proportionality",
    "hard",
    "Meydandaki çeşmede 3 dakikada 12 L, 6 dakikada 24 L, 9 dakikada 33 L su birikiyor. Hangi gözlem doğru orantıyı çürütür?",
    "Üçüncü ölçümde dakika başına su miktarı değişir.",
    "Ölçüm süreleri eşit değildir.",
    "Her ölçümde su miktarı artar.",
    "Litre ve dakika farklı birimlerdir.",
    "Aynı sürede biriken miktarı her ölçüm için düşün.",
    "İlk iki ölçüm dakikada 4 L verir. Bu oran sürseydi 9 dakikada 36 L birikirdi. 33 L gözlemi orana uymaz."
  ],
  [
    "percent",
    "easy",
    "Kooperatif, topladığı 80 kasanın dörtte birini köy okuluna ayırdı. Bu pay yüzde kaçtır?",
    "%25",
    "%4",
    "%20",
    "%75",
    "Yüz eş parçalık bir bütünde aynı payı hayal et.",
    "Bir bütünün dört eş parçasından biri 100 ÷ 4 = 25 parçaya, yani %25’e karşılık gelir."
  ],
  [
    "percent",
    "medium",
    "Kütüphanedeki kitap sayısı 240’tan 300’e çıktı. Başlangıca göre artış yüzde kaçtır?",
    "%25",
    "%20",
    "%60",
    "%80",
    "Değişimi hangi kitap sayısıyla karşılaştırman gerektiğini düşün.",
    "60 kitap eklendi. Başlangıca göre artış 60 ÷ 240 × 100 = %25 olur."
  ],
  [
    "percent",
    "hard",
    "Fırının 500 ₺ tutan siparişine önce %20 indirim, sonra indirimli tutara %10 teslimat ücreti uygulanıyor. Son ödeme kaç liradır?",
    "440 ₺",
    "450 ₺",
    "400 ₺",
    "550 ₺",
    "İki yüzde için esas alınan tutarları ayrı ayrı belirle.",
    "İndirim 100 ₺, indirimli tutar 400 ₺ olur. Teslimat 40 ₺ tutar. Ödeme 440 ₺ olur."
  ]
];
  for (const [topic, level, prompt, answer, b, c, d, hint, solution] of villageQuestions) {
    add(topic, level, prompt, answer, [answer, b, c, d], hint, solution);
  }
  const names = { ratio: "Oran", proportionality: "Orantılı durumları yorumlama", percent: "Yüzde" };
  const codes = { ratio: "MAT.7.1.5", proportionality: "MAT.7.1.6", percent: "MAT.7.1.7" };
  window.QuestionBank = { byTopic: bank, names: names, codes: codes, count: Object.values(bank).reduce(function (sum, levels) { return sum + Object.values(levels).reduce(function (n, arr) { return n + arr.length; }, 0); }, 0), perTopic: 75, perDifficulty: 25 };
})();
