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
    list.push({ id: id, topic: topic, level: level, family: 'temel', prompt: prompt.charAt(0).toLocaleUpperCase("tr-TR") + prompt.slice(1), answer: answer, choices: unique.slice(0, 4), hint: hint, solution: solution });
  }
  function numericChoices(answer, suffix, alt) {
    const values = [answer].concat(alt || [answer + 4, Math.max(0, answer - 3), answer * 2 + 1]);
    const out = [];
    values.forEach(function (v) { const s = number(v) + (suffix || ""); if (out.indexOf(s) < 0) out.push(s); });
    let k = 1; while (out.length < 4) { const s = number(answer + k * 7) + (suffix || ""); if (out.indexOf(s) < 0) out.push(s); k++; }
    return out;
  }
  const ratioContexts = ["kooperatifte", "zeytinlikte", "köy pazarında", "fidanlıkta", "iskelede", "köy mutfağında", "meydanda", "üretici birliğinde"];
  for (let i = 0; i < 6; i++) {
    const a = 6 + (i % 4) * 3 + Math.floor(i / 12) * 2;
    const b = 9 + (i % 3) * 3 + Math.floor(i / 6) * 2;
    const d = gcd(a, b), x = a / d, y = b / d, answer = x + ":" + y;
    const choices = [answer, (x === y ? (x+2) + ":" + y : y + ":" + x), (x + 1) + ":" + y, x + ":" + (y + 1)];
    add("ratio", "easy", ratioContexts[i % 8] + " " + a + " kasa zeytin ve " + b + " kasa incir var. Zeytin miktarının incir miktarına oranı en sade hâliyle nedir?", answer, choices, "Oranı soruda verilen sırayla yaz. Sonra iki nicelikte ortak olan çarpanı düşün.", a + ":" + b + " oranının iki terimini de " + d + " sayısına böleriz: " + a + " ÷ " + d + " : " + b + " ÷ " + d + " = " + answer + ".");
  }
  for (let i = 0; i < 6; i++) {
    const qty = 2 + (i % 7), unit = 9 + (Math.floor(i / 7) * 5) + (i % 3) * 2, total = qty * unit;
    const answer = unit;
    add("ratio", "medium", ratioContexts[i % 8] + " " + qty + " kg " + contexts[i % 8] + " toplam " + number(total) + " ₺ tuttu. Aynı fiyattan 1 kg için birim fiyat kaç liradır?", number(answer) + " ₺/kg", numericChoices(answer, " ₺/kg", [answer + 5, Math.max(1, answer - 4), answer * 2]), "Birim oran, toplam fiyatı karşılaştırılan kilogram sayısına göre ifade eder. Bir kilogramı ayrı düşün.", number(total) + " ₺ toplamı " + qty + " eşit kilogram birimine karşılık gelir. Birim fiyat " + number(total) + " ÷ " + qty + " = " + number(answer) + " ₺/kg olur.");
  }
  for (let i = 0; i < 6; i++) {
    const qa = 2 + (i % 5), qb = 3 + ((i * 2) % 6), ra = 18 + (i % 7) * 3, rb = 16 + ((i * 3) % 8) * 2;
    const priceA = ra, priceB = rb + ((priceA === rb) ? 5 : 0), label = priceA < priceB ? "A" : "B";
    const ans = label + " ürünü daha hesaplıdır.";
    const opts = [ans, (label === "A" ? "B" : "A") + " ürünü daha hesaplıdır.", "İki ürünün kilogram fiyatı aynıdır.", "Paket miktarları farklı olduğu için karşılaştırma yapılamaz."];
    const totalA = qa * priceA, totalB = qb * priceB;
    add("ratio", "hard", "A seçeneğinde " + qa + " kg " + contexts[i % 8] + " " + number(totalA) + " ₺, B seçeneğinde " + qb + " kg " + contexts[(i + 3) % 8] + " " + number(totalB) + " ₺. Kilogram fiyatlarına göre hangi seçenek daha hesaplıdır?", ans, opts, "Toplam tutarları doğrudan kıyaslama; miktarları da hesaba katarak ikisini aynı birime getir.", "A seçeneği: " + number(totalA) + " ÷ " + qa + " = " + number(priceA) + " ₺/kg. B seçeneği: " + number(totalB) + " ÷ " + qb + " = " + number(priceB) + " ₺/kg. Daha düşük birim fiyat " + label + " seçeneğindedir.");
  }

  const services = ["fidan", "zeytin kasası", "su bidonu", "pazar filesi", "çöp torbası", "somun ekmek", "kitap kolisi", "kaldırım taşı"];
  for (let i = 0; i < 6; i++) {
    const x1 = 2 + (i % 6), unit = 4 + (i % 5), x2 = x1 * (2 + (i % 3));
    const yes = i % 2 === 0, y1 = x1 * unit, y2 = yes ? x2 * unit : x2 * unit + 2 + (i % 4);
    const answer = yes ? "Orantılı; birim başına miktar aynı kalıyor." : "Orantılı değil; birim başına miktar değişiyor.";
    const choices = ["Orantılı; birim başına miktar aynı kalıyor.", "Orantılı değil; birim başına miktar değişiyor.", "Orantılı; yalnızca toplam değer artıyor.", "Orantılı değil; iki niceliğin sayıları farklı."];
    add("proportionality", "easy", "" + x1 + " " + services[i % 8] + " için " + y1 + " birim kaynak kullanılıyor; " + x2 + " " + services[i % 8] + " için " + y2 + " birim kaynak gerekiyor. İki nicelik doğru orantılı mıdır?", answer, choices, "Her durumu kendi birim miktarıyla karşılaştır. Yalnızca artıp azalmaları değil, çarpımsal ilişkinin korunup korunmadığını düşün.", yes ? y1 + " ÷ " + x1 + " = " + unit + " ve " + y2 + " ÷ " + x2 + " = " + unit + ". Birim oran değişmediği için durumlar doğru orantılıdır." : y1 + " ÷ " + x1 + " = " + unit + ", ancak " + y2 + " ÷ " + x2 + " aynı değeri vermez. Birim oran sabit kalmadığı için durumlar doğru orantılı değildir.");
  }
  for (let i = 0; i < 6; i++) {
    const x1 = 2 + (i % 7), rate = 6 + (i % 5) * 2 + Math.floor(i / 8), x2 = x1 * (2 + (i % 3)), x3 = x2 + x1;
    const y1 = x1 * rate, y2 = x2 * rate, y3 = x3 * rate;
    const proportional = i % 3 !== 0;
    const finalY = proportional ? y3 : y3 + 3;
    const answer = proportional ? "Orantılı" : "Orantılı değil";
    const choices = ["Orantılı", "Orantılı değil", "Karar vermek için niceliklerin toplamı gerekir", "Sadece ilk iki değer karşılaştırılabilir"];
    const solution = proportional ? y1 + " ÷ " + x1 + " = " + rate + ", " + y2 + " ÷ " + x2 + " = " + rate + " ve " + finalY + " ÷ " + x3 + " = " + rate + ". Birim oran sabit, ilişki doğru orantılıdır." : y1 + " ÷ " + x1 + " = " + rate + ", " + y2 + " ÷ " + x2 + " = " + rate + ", ancak " + finalY + " ÷ " + x3 + " farklı çıkar. Bu nedenle ilişki doğru orantılı değildir.";
    add("proportionality", "medium", "Bir üretim tablosunda " + x1 + " saat için " + y1 + " ürün, " + x2 + " saat için " + y2 + " ürün, " + x3 + " saat için " + finalY + " ürün kaydediliyor. Saat ile ürün sayısı arasında doğru orantı var mıdır?", answer, choices, "Her satırda ürün sayısını saate bölerek birim oranları karşılaştır. Tüm satırlar aynı çarpımsal ilişkiyi vermeli.", solution);
  }
  for (let i = 0; i < 6; i++) {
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
  for (let i = 0; i < 6; i++) {
    const whole = 80 + (i % 8) * 40 + Math.floor(i / 8) * 20, pct = rates[(i * 3) % rates.length], result = whole * pct / 100;
    add("percent", "easy", percentContexts[i % 8] + " " + whole + " katılımcı var. Öneriye destek oranı %" + pct + " olduğuna göre kaç kişi öneriyi destekliyor?", number(result) + " kişi", numericChoices(result, " kişi", [result + 8, Math.max(0, result - 6), whole - result]), "Yüzde, bütünün 100 eş parçaya ayrıldığını anlatır. Soruda verilen bütünün kaç eş parçasının istendiğini belirle.", whole + " × " + pct + " ÷ 100 = " + number(result) + ". Öneriyi " + number(result) + " kişi destekliyor.");
  }
  for (let i = 0; i < 6; i++) {
    const pct = [20, 25, 30, 40, 50, 60][i % 6], whole = 120 + (i % 4) * 80 + Math.floor(i / 6) * 40, part = whole * pct / 100;
    if (i % 2 === 0) {
      add("percent", "medium", "Yeni su deposunu destekleyen " + number(part) + " hane, mahalledeki tüm hanelerin yüzde " + pct + " kadarını oluşturuyor. Mahallede kaç hane vardır?", number(whole) + " hane", numericChoices(whole, " hane", [whole + 40, Math.max(20, whole - 40), part * 2]), "Verilen hane sayısının bütünün hangi payına karşılık geldiğini düşün. Bu paydan bütüne nasıl ulaşabilirsin?", "%" + pct + " oranı " + pct + "/100’dür. Bütün hane sayısı " + number(part) + " ÷ (" + pct + "/100) = " + number(whole) + " olur.");
    } else {
      const compared = Math.round(whole * pct / 100);
      add("percent", "medium", "" + number(compared) + " seçmen, " + number(whole) + " seçmenin yüzde kaçıdır?", "%" + number(pct), ["%" + number(pct), "%" + number(Math.max(5, pct - 10)), "%" + number(Math.min(95, pct + 15)), "%" + number(100 - pct)], "Karşılaştırılan miktarı bütünün tamamıyla ilişkilendir. Yüzde, bu ilişkinin 100 eş parçadaki karşılığıdır.", number(compared) + " ÷ " + number(whole) + " = " + number(pct / 100) + ". Bu oranı 100 ile çarptığımızda %" + number(pct) + " elde edilir.");
    }
  }
  for (let i = 0; i < 6; i++) {
    const base = 160 + (i % 6) * 40 + Math.floor(i / 6) * 20, pct = [12.5, 15, 20, 25, 30, 40][i % 6], increase = i % 2 === 0, part = base * pct / 100, final = increase ? base + part : base - part;
    const word = increase ? "artırılıyor" : "azaltılıyor";
    add("percent", "hard", "Bir köy projesinin " + number(base) + " ₺ tutarındaki bütçesi %" + number(pct) + " oranında " + word + ". Yeni bütçe kaç liradır?", number(final) + " ₺", numericChoices(final, " ₺", [base, increase ? base - part : base + part, final + 20]), "Önce değişimin başlangıç bütçesinin yüzde kaçı olduğunu ve artış mı azalış mı istendiğini ayırt et. Son bütçeyi başlangıç değeriyle karşılaştır.", "Değişim miktarı: " + number(base) + " × " + number(pct) + " ÷ 100 = " + number(part) + " ₺. Bütçe " + number(base) + " ₺ " + (increase ? "+" : "−") + " " + number(part) + " ₺ = " + number(final) + " ₺ olur.");
  }
  // Her satır ayrı bir çözüm yolunu temsil eder. Altı veri seti aynı beceriyi pekiştirir.
  function exercise(topic, level, family, prompt, answer, unit, hint, solution, options) {
    const key = unit === '%' ? '%' + number(answer) : typeof answer === 'number' ? number(answer) + unit : answer;
    const choices = options || (unit === '%' ? numericChoices(answer, '').map(v => '%' + v) : numericChoices(answer, unit));
    add(topic, level, prompt, key, choices, hint, solution);
    bank[topic][level][bank[topic][level].length-1].family = family;
  }
  for (let n = 2; n <= 7; n++) {
    const R = (level, ...args) => exercise('ratio', level, ...args);
    const O = (level, ...args) => exercise('proportionality', level, ...args);
    const Y = (level, ...args) => exercise('percent', level, ...args);
    R('easy','kat','Duvar resminde '+(3*n)+' mavi ve 3 sarı kuş var. Mavi kuş sayısı sarı kuş sayısının kaç katıdır?',n,' kat','Her sarı kuşa aynı sayıda mavi kuş eşleştir.','Her sarı kuşa '+n+' mavi kuş düşer.');
    R('easy','sıra','Bir raftaki roman sayısının şiir kitabı sayısına oranı '+n+':1. Şiir kitabı sayısının roman sayısına oranı nedir?','1:'+n,'','İlk söylenen niceliğin oran içindeki yerini izle.','Karşılaştırma yönü değişince terimler yer değiştirir.',['1:'+n,n+':1','1:'+(n+1),(n+1)+':1']);
    R('easy','ölçü','Bir sürahide '+(n*100)+' mL şurup ve 1 L su var. Şurup miktarının su miktarına oranını ondalık olarak yaz.',n/10,'','İki hacmi aynı birimle ifade et.','1 L = 1000 mL. Oran '+(100*n)+' ÷ 1000 = '+number(n/10)+'.',[number(n/10),number(n/100),String(n),number(10/n)]);
    R('easy','ritim','Davulcu her '+n+' kısa vuruştan sonra bir uzun vuruş yapıyor. Bir tam grupta uzun vuruşların tüm vuruşlara oranı nedir?','1:'+(n+1),'','Bir grubun nerede bittiğine dikkat et.','Bir grupta '+(n+1)+' vuruşun biri uzundur.',['1:'+(n+1),'1:'+n,n+':1',n+':'+(n+1)]);
    R('medium','tarif','Ayranda yoğurdun suya oranı 2:3. '+(5*n)+' bardak karışımın kaç bardağı sudur?',3*n,' bardak','Karışımın tümünü kaç eş payın temsil ettiğini bul.','Beş payın her biri '+n+' bardaktır. Su üç pay, yani '+(3*n)+' bardaktır.');
    R('medium','ölçek','Köy krokisinde 2 cm gerçekte 50 metreyi gösteriyor. Krokide '+(n+2)+' cm olan yol kaç metredir?',25*(n+2),' m','Önce tek bir santimetrenin neyi temsil ettiğini düşün.','1 cm 25 m gösterir. Yol '+(n+2)+' × 25 = '+(25*(n+2))+' metredir.');
    R('medium','birim','Çeşme '+(n*3)+' litre suyu 30 saniyede dolduruyor. Aynı hızla dakikada kaç litre akar?',n*6,' L/dk','Zaman birimini değiştirirken kaç eş süre kullandığına dikkat et.','Bir dakika iki yarım dakikadır. Debi '+(n*3)+' × 2 = '+(6*n)+' L/dk olur.');
    R('medium','fark','Koroda çocukların yetişkinlere oranı 5:3. Çocuk sayısı yetişkin sayısından '+(2*n)+' fazla. Kaç yetişkin var?',3*n,' kişi','Verilen farkın kaç oran payına denk geldiğini düşün.','İki pay '+(2*n)+' kişi eder. Üç pay '+(3*n)+' yetişkindir.');
    R('hard','değişim','Sepette '+(2*n)+' armut ve '+(3*n)+' elma var. Armutların elmalara oranını 1:1 yapmak için yalnızca elma çıkarılıyor. Kaç elma çıkarılmalı?',n,' elma','Son durumda iki meyveden ne kadar bulunmalı?','Elma sayısı '+(2*n)+' olmalıdır. Çıkan miktar '+(3*n)+' − '+(2*n)+' = '+n+' olur.');
    R('hard','verim','A tezgâhı 30 dakikada '+(4*n)+' sepet, B tezgâhı 20 dakikada '+(3*n)+' sepet örüyor. Bir saatte hızlı tezgâh kaç sepet fazla örer?',n,' sepet','İki üretimi eşit süreye taşı.','Saatte A '+(8*n)+', B '+(9*n)+' sepet örer. Fark '+n+' sepettir.');
    R('hard','birleşik','Fidanlıkta çamların meşelere oranı 2:3, meşelerin zeytinlere oranı 3:4. Toplam '+(9*n)+' fidanın kaçı çam veya zeytindir?',6*n,' fidan','Her iki karşılaştırmada ortak olan türü bul.','Çam, meşe ve zeytin 2:3:4 oranındadır. Dokuz payın altısı '+(6*n)+' fidandır.');
    R('hard','fire','Kooperatif '+(5*n)+' kg incire '+(60*n)+' ₺ ödedi. Kurutunca '+(2*n)+' kg kaldı. Başka gider yoksa kuru incirin kilogram maliyeti kaç liradır?',30,' ₺/kg','Ödenen toplam ile satışa kalan miktarı eşleştir.','Toplam '+(60*n)+' ₺, kalan '+(2*n)+' kg ürüne aittir. Kilogram maliyeti 30 ₺ olur.'); 
    O('easy','kat','Bir makinede paket sayısı ile süre doğru orantılı. Süre '+n+' katına çıkınca paket sayısı kaç katına çıkar?',n,' kat','Eşit sürelerde üretimin nasıl değiştiğini düşün.','Süre ve üretim aynı katsayıyla çarpılır.');
    O('easy','başlangıç','Depoda baştan '+(5*n)+' L su var. Her dakika 2 L ekleniyor. Geçen süre ile toplam su neden doğru orantılı değildir?','Başlangıçta su vardır.','','Sıfır dakika için toplam suyu düşün.','Süre sıfırken miktar sıfır olmadığı için toplam su süreyle doğru orantılı değildir.',['Başlangıçta su vardır.','Süre dakika ile ölçülür.','Su düzenli artar.','Depoya her dakika su girer.']);
    O('easy','tablo','2 kutuda '+(2*n)+' kalem var. Kutu ve kalem sayılarının doğru orantılı olduğu bir tabloda 5 kutu satırında hangi sayı olmalı?',5*n,' kalem','Her kutunun temsil ettiği miktarı düşün.','Kutu başına '+n+' kalem düşer. Beş kutuda '+(5*n)+' kalem vardır.');
    O('easy','yorum','Bir bisikletli ilk saatte '+(5*n)+' km gidiyor. Yalnızca bu ölçümle tüm yolculukta mesafenin süreyle doğru orantılı olduğu söylenebilir mi?','Hayır, hızın sabit kaldığı bilinmiyor.','','Tek ölçümün diğer saatler hakkında ne söylediğini düşün.','Tek bir ölçüm farklı sürelerde birim hızın aynı kaldığını göstermez.',['Hayır, hızın sabit kaldığı bilinmiyor.','Evet, mesafe kilometreyle ölçülmüş.','Evet, bisiklet hareket etmiş.','Hayır, süre ve yol farklı birimlerde.']);
    O('medium','aykırı','Torbaların sayısı 1, 2, 3 ve 4. Sırasıyla '+[n,2*n,3*n+1,4*n].join(', ')+' kg tartılıyorlar. Hangi satır diğer üçünün doğru orantısını bozar?',3,'. satır','Her satırı tek torbaya indir.','Üçüncü satır '+(3*n)+' kg olmalıydı. Diğer satırlar torba başına '+n+' kg verir.',['3. satır','1. satır','2. satır','4. satır']);
    O('medium','grafik','Yatay ekseni saat, düşey ekseni metre olan doğru orantı grafiği (2, '+(2*n)+') noktasından geçiyor. Saat 7 iken düşey eksende hangi değer okunur?',7*n,' m','Doğrunun başlangıcını ve saatteki ilerlemeyi düşün.','Birim saatte '+n+' m ilerlenir. 7 saatte '+(7*n)+' m olur.');
    O('medium','paket','Tanesi '+n+' ₺ olan defterlerde üçüncü defter ücretsiz. Hangi alımda toplam ücret, adet ile birim etiket fiyatının çarpımından ilk kez ayrılır?',3,' defter','Kampanyanın ilk kez hangi sepette devreye girdiğini bul.','Üç defter için '+(3*n)+' ₺ yerine '+(2*n)+' ₺ ödenir.',['3 defter','1 defter','2 defter','4 defter']);
    O('medium','sabit','Bir taşıyıcı toplam ücret olarak 2 koli için '+(5+2*n)+' ₺, 4 koli için '+(5+4*n)+' ₺ alıyor. Her iki toplamdan kaç lira çıkarılırsa kalan ücretler koli sayılarıyla doğru orantılı olur?',5,' ₺','İkinci koli sayısının ilkinin kaç katı olduğuna bak.','Her iki tutardan 5 ₺ çıkınca kalanlar '+(2*n)+' ve '+(4*n)+' ₺ olur. Koli sayısı gibi ücret de ikiye katlanır.');
    O('hard','düzelt','Bir değirmende 3 saatte '+(3*n)+' kg, 8 saatte '+(8*n+4)+' kg un ölçüldü. İlk ölçüm doğruysa ikinci ölçüm kaç kg azaltılınca tablo doğru orantılı olur?',4,' kg','İlk satırın gerektirdiği üretim hızıyla ikinci satırı tahmin et.','Sekiz saat için beklenen '+(8*n)+' kg olur. Kayıt 4 kg fazladır.');
    O('hard','model','Fatura, litre ile doğru orantılı. 3 L için '+(3*n)+' ₺ ödendiğine göre L litre için hangi ücret kuralı uygundur?',n+' × L','','Kuralı hem sıfır litre hem de verilen ölçüm için dene.','Litre başına '+n+' ₺ ödenir. Toplam, bu değer ile litrenin çarpımıdır.',[n+' × L',n+' + L','L ÷ '+n,(3*n)+' × L']);
    O('hard','eşik','İlk '+n+' saat boyunca saatlik ücret 10 ₺, sonraki her saat 5 ₺. Başlangıçtan itibaren hangi saatin sonunda toplam ücret ilk kez 10 × saat kuralına uymaz?',n+1,'. saat','Yeni tarifeyle ücretlenen ilk zaman dilimini belirle.','İlk '+n+' saatte kural geçerlidir. Sonraki saat toplamı 10 yerine 5 ₺ artırır.');
    O('hard','grafikkayma','Bir grafikte tüm ölçümlere yanlışlıkla aynı yükseklik eklenmiş. 1 saatte '+(n+3)+' m, 2 saatte '+(2*n+3)+' m görünüyor. Gerçek mesafe zamanla doğru orantılıysa 5 saatte kaç metredir?',5*n,' m','İki ölçümün farkında ortak hataya ne olur?','Bir saatlik fark '+n+' metredir. Gerçek yol 5 × '+n+' = '+(5*n)+' m olur.');
    Y('easy','kalan','Sinema gecesinde 100 koltuğun '+(10*n)+' tanesi dolu. Koltukların yüzde kaçı boş?',100-10*n,'%','Önce bütünü ve geriye kalan kısmı düşün.','100 koltuktan '+(100-10*n)+' tanesi boş olduğu için oran %'+(100-10*n)+' olur.');
    Y('easy','kesir','Bir panodaki ilanların '+n+'/10 kadarı sporla ilgili. Bu pay yüzde kaçtır?',10*n,'%','Aynı payı yüz eş parçayla göstermeyi düşün.','Pay ve paydayı 10 ile çarpınca '+(10*n)+'/100 elde edilir.');
    Y('easy','ondalık','Seçim provasında oyların 0,'+n+' kadarı yeşil listeye gitti. Bu payı yüzde olarak yaz.',10*n,'%','Ondalık gösterimdeki basamak değerini düşün.','0,'+n+' bütünün yüzde '+(10*n)+' kadarıdır.');
    Y('easy','yarım','Şenlikte '+(20*n)+' biletin %50’si sabah satıldı. Sabah kaç bilet satıldı?',10*n,' bilet','Yüzde ellinin hangi basit kesre denk geldiğini düşün.','Biletlerin yarısı '+(10*n)+' bilettir.');
    Y('medium','puan','Bir önerinin destek oranı %'+(5*n)+' iken %'+(5*n+12)+' oldu. Artış kaç yüzde puandır?',12,' yüzde puan','İki oranın yüzde ölçeğindeki yerlerine bak.','İki yüzde arasındaki fark '+(5*n+12)+' − '+(5*n)+' = 12 yüzde puandır.');
    Y('medium','indirim','Bir çanta %25 indirimle '+(30*n)+' ₺ oldu. İndirimden önce fiyatı kaç liraydı?',40*n,' ₺','Ödenen tutarın eski fiyatın hangi bölümünü temsil ettiğini bul.','Eski fiyatın dörtte üçü '+(30*n)+' ₺ ise tamamı '+(40*n)+' ₺ eder.');
    Y('medium','tamamla','Kütüphanedeki '+(20*n)+' kitabın %25’i masal, %35’i şiir, kalanı romandır. Kaç roman vardır?',8*n,' roman','Önce romanlara kalan payı belirle.','Romanların payı %40’tır. '+(20*n)+' × 0,4 = '+(8*n)+' roman.');
    Y('medium','hedef','Kooperatif '+(10*n)+' fidan dikti. Hedef bunun %20 fazlası. Hedefe ulaşmak için kaç fidan daha gerekir?',2*n,' fidan','Soruda hedefin tamamı mı yoksa eksik kısmı mı isteniyor?','Ek dikim '+(10*n)+' × 0,2 = '+(2*n)+' fidandır.');
    Y('hard','ardışık','Bir ürünün '+(100*n)+' ₺ olan fiyatı önce %20 artıp sonra yeni fiyat üzerinden %20 azalıyor. Son fiyat kaç liradır?',96*n,' ₺','İki değişimde kullanılan başlangıç değerlerini ayır.','Artıştan sonra '+(120*n)+' ₺ olur. Bunun %80’i '+(96*n)+' ₺ eder.');
    Y('hard','ağırlık','İlk sandıktaki '+(10*n)+' oyun %60’ı, ikinci sandıktaki '+(20*n)+' oyun %30’u aynı adaya verildi. İki sandık birlikte sayıldığında adayın oy oranı yüzde kaçtır?',40,'%','Yüzdeleri birleştirmeden önce oy sayılarına dön.','Aday '+(6*n)+' + '+(6*n)+' oy aldı. Toplam '+(30*n)+' oy içinde payı %40’tır.');
    Y('hard','ters','Arşivdeki fotoğrafların %25’i sergiye çıkarıldı. Kalanların üçte biri olan '+(5*n)+' fotoğraf tarandı. Başta kaç fotoğraf vardı?',20*n,' fotoğraf','Tarama oranının hangi gruba uygulandığını belirle.','Sergiden sonra '+(15*n)+' fotoğraf kalmıştı. Bu sayı bütünün dörtte üçüdür. Başta '+(20*n)+' fotoğraf vardı.');
    Y('hard','tercih','Sepet '+(100*n)+' ₺ tutuyor. Bir kupon %15, diğeri '+(12*n)+' ₺ indirim sağlıyor. Yalnızca bir kupon kullanılabiliyor. Daha iyi kupon kaç lira ek tasarruf sağlar?',3*n,' ₺','İki indirimi aynı birime çevir.','Yüzde indirimi '+(15*n)+' ₺ eder. Fark '+(15*n)+' − '+(12*n)+' = '+(3*n)+' ₺ olur.');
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
    bank[topic][level][bank[topic][level].length-1].family = 'meydan';
  }
  for (const [topic, levels] of Object.entries(window.VillageCases)) {
    for (const [level, cases] of Object.entries(levels)) {
      for (const [prompt, answer, b, c, d, hint, solution] of cases) {
        add(topic, level, prompt, answer, [answer, b, c, d], hint, solution);
        const question = bank[topic][level].at(-1);
        question.family = 'senaryo-' + question.id;
      }
    }
  }
  for (const [topic, level, title, rows, prompt, choices, hint, solution] of window.VillageExhibits) {
    add(topic, level, prompt, choices[0], choices, hint, solution);
    const question = bank[topic][level].at(-1);
    question.family = 'belge';
    question.exhibit = {title, rows};
  }

  const flagProblems = [
  [
    "ratio",
    "easy",
    [
      4,
      6
    ],
    "Kırmızı bayrak sayısının mavi bayrak sayısına oranı en sade biçimde nedir?",
    [
      "2:3",
      "3:2",
      "2:5",
      "4:5"
    ],
    "Aynı büyüklükteki grupları eşleştir.",
    "4:6 oranının iki terimini 2 ile sadeleştirince 2:3 elde edilir."
  ],
  [
    "ratio",
    "medium",
    [
      3,
      5
    ],
    "Her bayrak 4 haneyi temsil ediyor. Mavi listedeki hane sayısı kırmızıdan kaç fazladır?",
    [
      "8",
      "2",
      "12",
      "20"
    ],
    "Simgeler arasındaki farkı gerçek sayıya dönüştür.",
    "İki bayraklık fark 2 × 4 = 8 hanedir."
  ],
  [
    "ratio",
    "hard",
    [
      4,
      8
    ],
    "Bayrakların renk oranını 1:1 yapmak için kaç mavi bayrağı kırmızıya çevirmelisin?",
    [
      "2",
      "4",
      "6",
      "1"
    ],
    "Her değişimde iki renk de etkilenir.",
    "12 bayrağın altışarı aynı renkte olmalı. İki mavi kırmızıya dönüşür."
  ],
  [
    "proportionality",
    "easy",
    [
      2,
      6
    ],
    "İlk gün kırmızı, ikinci gün mavi bayraklar asıldı. Çalışma süresi iki katına çıktı. Bayrak sayısı süreyle doğru orantılı mı?",
    [
      "Hayır, sayı üç katına çıktı.",
      "Evet, ikisi de arttı.",
      "Evet, sayı iki katına çıktı.",
      "Hayır, sayı azaldı."
    ],
    "Her iki değişimin katsayısını incele.",
    "Süre 2 katına, sayı ise 6 ÷ 2 = 3 katına çıktı."
  ],
  [
    "proportionality",
    "medium",
    [
      3,
      8
    ],
    "İlk ekip 1 saatte kırmızıları, ikinci ekip 3 saatte mavileri astı. İkinci ekip aynı saatlik hıza ulaşmak için bu sürede kaç bayrak daha asmalıydı?",
    [
      "1",
      "3",
      "5",
      "9"
    ],
    "İlk ekibin aynı sürede asacağı miktarı düşün.",
    "3 saatte 9 bayrak beklenir. 8 asıldığı için 1 eksik."
  ],
  [
    "proportionality",
    "hard",
    [
      5,
      9
    ],
    "Kırmızı ekip 2, mavi ekip 4 saat çalıştı. Her ekipte bir bayrak önceden asılıydı. Yalnızca yeni asılan bayrakların sayısı süreyle doğru orantılı mı?",
    [
      "Evet, ikisi de saatte 2 bayrak astı.",
      "Hayır, 9 sayısı 5’in iki katı değil.",
      "Evet, ikisi de saatte 4 bayrak astı.",
      "Hayır, ekiplerin süreleri farklı."
    ],
    "Başlangıçtaki bayrağı hangi sayıya dahil edeceğini düşün.",
    "Yeni bayraklar 4 ve 8. Süreler 2 ve 4 saat. Her ikisinde de saatte 2 bayrak asıldı."
  ],
  [
    "percent",
    "easy",
    [
      4,
      6
    ],
    "Bayrakların yüzde kaçı mavidir?",
    [
      "%60",
      "%40",
      "%6",
      "%66"
    ],
    "Önce bütünü belirle.",
    "10 bayrağın 6 tanesi mavi. 6/10 = %60."
  ],
  [
    "percent",
    "medium",
    [
      3,
      9
    ],
    "Toplam bayrak sayısı değişmeden kırmızıların payını %50 yapmak için kaç mavi bayrağın rengi değişmeli?",
    [
      "3",
      "6",
      "4",
      "2"
    ],
    "Hedef payı bayrak sayısına çevir.",
    "12 bayrağın yarısı 6 eder. 3 kırmızı daha gerekir."
  ],
  [
    "percent",
    "hard",
    [
      4,
      6
    ],
    "Yalnızca kırmızı bayrak ekleyerek mavilerin payını %40 yapmak istiyorsun. Kaç bayrak eklemelisin?",
    [
      "5",
      "2",
      "4",
      "6"
    ],
    "Sayısı sabit kalan renk yeni toplamın hangi payı olacak?",
    "6 mavi yeni toplamın %40’ıdır. Toplam 15 olmalı. 15 − 10 = 5 bayrak eklenir."
  ]
];
  for (const [topic, level, flags, prompt, choices, hint, solution] of flagProblems) {
    add(topic, level, prompt, choices[0], choices, hint, solution);
    const question = bank[topic][level].at(-1);
    question.family = 'bayrak';
    question.flags = flags;
  }
  // Aynı soru kalıbının cevabı da aynıysa yalnızca bir örneğini tut.
  for (const levels of Object.values(bank)) {
    for (const [level, questions] of Object.entries(levels)) {
      const seen = new Set();
      levels[level] = questions.filter(question => {
        const key = question.family + '/' + question.answer;
        if (seen.has(key)) return false;
        seen.add(key);
        return true;
      });
    }
  }
  // Give the measurements their own card, keeping the task short.
  function prepareQuestion(q) {
    const values = q.prompt.match(/\d+/g)?.map(Number) || [];
    if (q.topic === 'proportionality' && q.family === 'temel') {
      const [a,b,c,d,e,f,g,h] = values;
      if (q.level === 'easy') {
        const item = q.id === 'OE01' ? 'fidan' : 'kasa';
        q.exhibit = {title:'Bahçede sulama ve temizlik', rows:[a+' '+item+' → '+b+' L su',c+' '+item+' → '+d+' L su']};
        q.prompt = 'Kullanılan su miktarı ile '+item+' sayısı doğru orantılı mı?';
        q.hint = 'İki satırda da tek bir '+item+' için gereken suyu düşün.';
      } else if (q.level === 'medium') {
        q.exhibit = {title:'Atölyenin üretim kaydı',rows:[a+' saat → '+b+' sepet',c+' saat → '+d+' sepet',e+' saat → '+f+' sepet']};
        q.prompt = 'Çalışma süresi ile örülen sepet sayısı doğru orantılı mı?';
        q.hint = 'Bir saatte örülen sepet sayısı her satırda aynı mı?';
      } else {
        q.exhibit = {title:'Bir saatlik çalışma',rows:['A · '+a+' kişi '+b+' paket, '+c+' kişi '+d+' paket hazırlıyor.','B · '+e+' kişi '+f+' fidan, '+g+' kişi '+h+' fidan dikiyor.']};
        q.prompt = 'Hangi ekipte kişi sayısı ile yapılan iş doğru orantılıdır?';
        q.hint = 'Kişi sayısı iki katına çıkınca yapılan iş nasıl değişmiş?';
        q.solution = 'A ekibinde paket sayısı '+b+' iken '+d+' olmuş. B ekibinde fidan sayısı '+f+' iken '+h+' olmuş. Kişi sayısı gibi iş miktarı da iki katına çıkmalı. Sonuç: '+q.answer+'.';
      }
    }
    if (q.family === 'grafik') {
      q.prompt = 'Bir salyangoz sabit hızla 2 saatte '+values[1]+' metre gidiyor. Aynı hızla 7 saatte kaç metre gider?';
      q.hint = 'Bir saatte ne kadar yol aldığını düşün.';
    }
    if (q.family === 'model') {
      q.prompt = '3 litre süt '+values[1]+' ₺ tutuyor. Litre fiyatı değişmiyor. x litre süt kaç liradır?';
      q.choices = q.choices.map(choice => choice.replaceAll('L','x'));
      q.answer = q.answer.replaceAll('L','x');
      q.hint = 'Önce bir litrenin fiyatını düşün. x, alınan litre sayısını gösteriyor.';
    }
    if (q.family === 'grafikkayma') {
      q.prompt = 'Bir bisikletin sayacı yola çıkarken sıfırlanmamış. Sabit hızla giderken sayaç ilk saatin sonunda '+values[1]+' km, ikinci saatin sonunda '+values[3]+' km gösteriyor. Bisiklet 5 saatte kaç km yol alır?';
      q.choices = q.choices.map(c=>c.replace(' m',' km'));
      q.answer = q.answer.replace(' m',' km');
      q.solution = 'Bir saatte '+(values[3]-values[1])+' km yol alır. Beş saatte '+q.answer+' gider.';
      q.hint = 'İlk ve ikinci saat sonundaki sayaç değerlerini karşılaştır.';
    }
    if (q.topic === 'percent' && q.level === 'easy' && q.family === 'temel') {
      q.grid = values[1];
    }
  }
  for (const levels of Object.values(bank)) {
    for (const pool of Object.values(levels)) pool.forEach(prepareQuestion);
  }
  const names = { ratio: "Oran", proportionality: "Orantılı durumları yorumlama", percent: "Yüzde" };
  const codes = { ratio: "MAT.7.1.5", proportionality: "MAT.7.1.6", percent: "MAT.7.1.7" };
  window.QuestionBank = { byTopic: bank, names: names, codes: codes, count: Object.values(bank).reduce(function (sum, levels) { return sum + Object.values(levels).reduce(function (n, arr) { return n + arr.length; }, 0); }, 0) };
})();
