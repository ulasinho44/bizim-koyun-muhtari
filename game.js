(() => {
  'use strict';
  const $ = id => document.getElementById(id);
  const topics = [
    { key:'ratio', title:'Oran ve birim fiyat', code:'MAT.7.1.5', area:'Meydan Mahallesi' },
    { key:'proportionality', title:'Orantılı durumları yorumlama', code:'MAT.7.1.6', area:'Zeytinlik Yolu' },
    { key:'percent', title:'Doğru orantı ve yüzde', code:'MAT.7.1.7', area:'Sahil Mahallesi' }
  ];
  const rivals = [
    ['Nihat Usta','Kahvehane sahibi','man','Kahvenin hatırı uzun, ama hesabı doğru yapanın sözü de dinlenir.'],
    ['Fadime Abla','Bahçıvan','woman','Bahçede sabır önemli; bakalım hesabında da sabırlı mısın?'],
    ['Rıza Kaptan','Balıkçı','man','Deniz gibi değişken bir soru gelirse şaşırma!'],
    ['Münevver Hanım','Terzi','woman','Dikişleri sıkı attım; sen de hesabını sağlam tut.'],
    ['Hasan Çiftçi','Üretici','man','Tarlada ölçü şaşmaz, burada da şaşmasın.'],
    ['Sevgi Öğretmen','Öğretmen','woman','Sınıf hazır; çözümünü merakla bekliyoruz.'],
    ['Orhan Usta','Marangoz','man','Tahtayı ölçmeden kesmem; sayıları da iyi ölç.'],
    ['Gülizar Teyze','Kooperatifçi','woman','Kooperatifte hesap ortak, karar da ortak.'],
    ['Murat Genç','Veteriner','man','Her sonucun bir nedeni var; bakalım bulabilecek misin?'],
    ['Emine Abla','Fırıncı','woman','Hamur kabarır, yüzdeler de; başlangıç değerini unutma.'],
    ['Cemal Dede','Arıcı','man','Arılar düzenli çalışır; orantı da düzen ister.'],
    ['Ayla Hanım','Muhtar adayı','woman','Son düello! Güzel düşün, acele etme.']
  ];
  const challenges = [
  "Ben çayları dizerken sen de oranları yerli yerine koyabilecek misin?",
  "İki fidana aynı etiketi astım. Bakalım hangisi daha hesaplı?",
  "Balığı tarttık, sıra kilo fiyatında. Terazin hazır mı?",
  "Kumaşı metreyle alırım. Top fiyatı tek başına beni ikna etmez!",
  "Fidanlar iki katına çıkınca su da iki katına çıkar mı dersin?",
  "Tablonun son satırına da baktın mı? Ben bazen sürprizi oraya saklarım.",
  "İkinci tezgâhı kurdum. Üretim de iki katına çıkacak mı bakalım?",
  "Kasalar arttı diye hemen karar verme. Kasa başına düşene de bak!",
  "Kliniğin bütçesini büyütüyoruz. Yüzdeyi hangi tutara uygulayacaksın?",
  "İndirimli ekmeğin etiketini birlikte kontrol edelim mi?",
  "Bu yıl kovanlar doldu. Artışı geçen yıla göre ölçebilir misin?",
  "Sandık açılmadan son söz senin. Yüzdenin bütününü doğru seç!"
];
  const areas = [
    {name:'Meydan Mahallesi',desc:'Pazar ve kahvehane çevresi',topic:topics[0]},
    {name:'Zeytinlik Yolu',desc:'Üreticiler ve okul çevresi',topic:topics[1]},
    {name:'Sahil Mahallesi',desc:'İskele ve kooperatif',topic:topics[2]}
  ];
  const KEY='bizim-koyun-muhtari.v3', OLD='bizim-koyun-muhtari.v2', PREF='bizim-koyun-muhtari.prefs.v1';
  const fresh = () => ({name:'',gender:'man',round:0,done:[],own:50,rival:50,score:0,turn:0,log:[],book:[],used:{},mode:'normal',lost:false,won:false});
  let S=fresh(), P={volume:.28,largeText:false,reduceMotion:false}, active=null, wrong=0, assisted=false;
  function load(){try{const d=JSON.parse(localStorage.getItem(KEY));if(d&&typeof d==='object')S={...fresh(),...d};else{const old=JSON.parse(localStorage.getItem(OLD));if(old){S.name=String(old.name||'');S.gender=old.gender==='woman'?'woman':'man';S.mode=old.mode==='challenge'?'challenge':'normal';S.done=Array.isArray(old.done)?old.done.filter(n=>Number.isInteger(n)&&n>=0&&n<12):[];S.round=Math.min(11,Number(old.round)||0);S.score=Number(old.score)||0;S.log=['Eski kayıt yeni kurallara aktarıldı. Bu bölümün destek puanları yenilendi.'];}}}catch{S=fresh();notice('Kayıt okunamadı; oyun bu oturumda çalışmaya devam ediyor.')}
    S.done = Array.isArray(S.done) ? [...new Set(S.done.filter(i => Number.isInteger(i) && i >= 0 && i < rivals.length))] : [];
    const pending = rivals.findIndex((_, i) => !S.done.includes(i));
    if (pending < 0) S.won = true;
    if (pending >= 0 && pending !== S.round) {
      S.round = pending;
      S.own = 50;
      S.lost = false;
    }
    S.own = Number.isFinite(S.own) ? Math.max(0, Math.min(100, S.own)) : 50;
    S.rival = 100 - S.own;
    S.lost = !S.won && S.own === 0;
    if (!Array.isArray(S.book)) S.book = [];
    if (!Array.isArray(S.log)) S.log = [];
    if (!S.used || typeof S.used !== 'object') S.used = {};
    try{const p=JSON.parse(localStorage.getItem(PREF));if(p)P={...P,...p}}catch{}applyPrefs()}
  function save(){try{localStorage.setItem(KEY,JSON.stringify(S))}catch{notice('Tarayıcı kaydı kullanılamıyor; bu oturum açık kaldığı sürece oyun sürer.')}}
  function savePrefs(){try{localStorage.setItem(PREF,JSON.stringify(P))}catch{}}
  function esc(v){return String(v).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
  function notice(s){const t=$('toast');if(!t)return;t.textContent=s;t.classList.remove('hidden');clearTimeout(notice.timer);notice.timer=setTimeout(()=>t.classList.add('hidden'),3600)}
  function screen(id){document.querySelectorAll('.screen').forEach(e=>e.classList.toggle('active',e.id===id));document.querySelectorAll('[data-screen]').forEach(e=>e.classList.toggle('active',e.dataset.screen===id));$('trophyCount').textContent=S.done.length;if(id==='menu')renderMenu();if(id==='map')renderMap();if(id==='book')renderBook();if(id==='game')renderGame();window.scrollTo({top:0,behavior:P.reduceMotion?'instant':'smooth'})}
  function updatePoster() {
    const woman = S.gender === 'woman';
    $('posterName').textContent = $('nameInput').value.trim() || 'Adın burada';
    $('posterCandidate').src = woman ? 'assets/candidate-female.png' : 'assets/candidate-male.png';
    document.querySelectorAll('[data-gender]').forEach(button => {
      const selected = button.dataset.gender === S.gender;
      button.classList.toggle('selected', selected);
      button.setAttribute('aria-pressed', String(selected));
    });
  }
  $('nameInput').addEventListener('input', updatePoster);
  function renderMenu(){ $('nameInput').value=S.name;updatePoster();$('fileTitle').textContent=S.won?'Mazbatan hazır.':S.name?'Kaldığın yerden':'Adaylık formu';$('fileIntro').textContent=S.won?'Üç mahalledeki tüm düelloları tamamladın.':S.name?areas[Math.floor(S.round/4)].name+' · Sıradaki rakibin '+rivals[S.round][0]+'.':'Üç mahallede 12 rakibin var. Soruları çöz, köylünün desteğini kazan.';$('homeProgress').textContent=S.done.length+' / 12 düello tamamlandı';document.querySelectorAll('[data-gender]').forEach(b=>b.classList.toggle('selected',b.dataset.gender===S.gender));$('startGame').textContent=S.won?'Mazbatayı gör':S.name?'Kampanyaya dön':'Kampanyaya başla';$('questionCount').textContent=QuestionBank.count; $('trophyCount').textContent=S.done.length; }
  const scenery = [0,1,2,3].map(i => 'assets/town-'+i+'.webp');
  function districtSeal(region) {
    const count = S.done.filter(index => Math.floor(index / 4) === region).length;
    const seals = ['Meydan Terazisi', 'Zeytin Dalı', 'Liman Feneri'];
    return count === 4 ? '✦ ' + seals[region] + ' mührünü kazandın' : seals[region] + ' mührü · ' + count + ' / 4 düello';
  }
  function renderMap(){ $('mapProgress').textContent=`${S.done.length} / 12 bölüm tamamlandı`; $('regions').innerHTML=areas.map((a,ri)=>`<article class="region"><div class="region-cover"><img src="${scenery[ri]}" alt=""><div><div class="label">BÖLGE ${ri+1} · ${a.topic.code}</div><h2>${a.name}</h2><small>${a.desc} · ${a.topic.title}</small></div></div><div class="district-stamp">${districtSeal(ri)}</div><div class="candidates">${rivals.slice(ri*4,ri*4+4).map((r,j)=>{const i=ri*4+j,done=S.done.includes(i),locked=!done&&i!==rivals.findIndex((_, index)=>!S.done.includes(index));return `<button class="candidate ${done?'done':''} ${i===S.round?'current':''}" data-candidate="${i}" ${locked||done?'disabled':''}><span class="candidate-num">${String(i+1).padStart(2,'0')}</span><span class="candidate-avatar"><img src="assets/rival-atlas-v2.png" style="left:-${(i%4)*100}%;top:-${Math.floor(i/4)*100}%" alt=""></span><span class="candidate-name">${r[0]}<small>${r[1]}</small></span><b>${done?'✓':locked?'Kilitli':'Düelloya gir →'}</b></button>`}).join('')}</div></article>`).join('') }
  function renderBook() {
    $('bookCount').textContent = QuestionBank.count + ' soru · 7. sınıf';
    const review = $('reviewOnly').checked;
    const entries = S.book.filter(entry => !review || entry.review).slice().reverse();
    $('learningList').innerHTML = entries.map(entry => `
      <details class="book-entry">
        <summary><small>${esc(entry.code)} · ${esc(entry.level)} · ${esc(entry.status || 'Doğru')}</small>${esc(entry.q)}</summary>
        <p><b>Doğru yanıt</b> · ${esc(entry.result)}</p>
        ${entry.solution ? '<p>'+esc(entry.solution)+'</p>' : ''}
      </details>`).join('') || '<p class="muted">'+(review ? 'Tekrar edilecek soru yok.' : 'Yanıtladığın soruları burada yeniden çözebilirsin.')+'</p>';
  }
  function recordQuestion(status) {
    const q = active.q;
    S.book.push({
      code: chapterTopic(S.round).code, level: levelNames[active.level], q: q.flags ? flagLabel(q.flags)+' · '+q.prompt : q.exhibit ? [q.exhibit.title, ...q.exhibit.rows, q.prompt].join(' · ') : q.prompt,
      result: q.answer, solution: q.solution, status, review: assisted || wrong > 0
    });
  }
  const levelNames = {easy:'Kolay', medium:'Orta', hard:'Zor'};
  const rewards = {easy:8, medium:14, hard:20};
  function chapterTopic(i){return areas[Math.floor(i/4)].topic}
  function renderGame(){if(S.won){certificate();return}const i=S.round,r=rivals[i],topic=chapterTopic(i);const backdrop=document.querySelector('.arena-bg');backdrop.setAttribute('src',scenery[i === 11 ? 3 : Math.floor(i/4)]);backdrop.parentElement.dataset.scene = i===11 ? 'night' : 'day';$('route').innerHTML = rivals.map((r, index) => 
      '<span title="' + esc(r[0]) + '" class="' + (index === i ? 'now' : S.done.includes(index) ? 'passed' : '') + '"></span>'
    ).join('');
    backdrop.alt=areas[Math.floor(i/4)].name;$('roundLabel').textContent=`BÖLÜM ${String(i+1).padStart(2,'0')} / 12`;$('roundTitle').textContent=areas[Math.floor(i/4)].name;$('topicLabel').textContent=`${topic.code} · ${topic.title}`;$('score').textContent=S.score;$('playerDisplay').textContent=S.name||'Aday';$('ownDisplay').textContent=`${S.own} destek puanı`;$('ownBar').style.width=S.own+'%';$('rivalDisplay').textContent=r[0];$('rivalDisplayPct').textContent=`${S.rival} destek puanı`;$('rivalBar').style.width=S.rival+'%';$('rivalName').textContent=r[0];$('rivalBio').textContent=r[1];$('rivalQuote').textContent='“'+challenges[i]+'”';$('rivalPortrait').innerHTML=avatar(i);$('arenaCaption').textContent=`${areas[Math.floor(i/4)].name.toLocaleUpperCase('tr-TR')}`;$('battleLog').innerHTML=S.log.slice(0,5).map(v=>`<div class="log-item">${esc(v)}</div>`).join('')||'<p class="muted">İlk hamleni seç.</p>';document.querySelectorAll('[data-level]').forEach(b=>b.disabled=S.lost||S.won||S.rival===0);const pf=$('playerFighter');pf.classList.toggle('face-right',S.gender==='woman');pf.src=S.gender==='woman'?'assets/candidate-female.png':'assets/candidate-male.png';const rf=$('rivalFighter');rf.style.left='-'+((i%4)*100)+'%';rf.style.top='-'+(Math.floor(i/4)*100)+'%'}
  function avatar(i){return `<img src="assets/rival-atlas-v2.png" style="left:-${(i%4)*100}%;top:-${Math.floor(i/4)*100}%" alt="${esc(rivals[i][0])}">`}
  function start() {
    if (S.won) return certificate();
    const name = $('nameInput').value.trim();
    if (!name) { notice('Kampanyaya başlamak için adını yaz.'); $('nameInput').focus(); return; }
    S.name = name;
    save();
    startMusic();
    resumeChapter();
  }
  function resumeChapter() {
    screen('game');
    if (S.lost) disqualify();
    else if (S.rival === 0) finishChapter();
  }
  function selectLevel(level){if(S.lost||S.rival<=0)return;const topic=chapterTopic(S.round).key,list=QuestionBank.byTopic[topic][level];const deckKey = 'tur3:'+topic+level;
    const families = [...new Set(list.map(q => q.family))];
    let used = S.used[deckKey] || [];
    const recent = used.slice(-5);
    if (used.length >= families.length) used = [];
    const available = families.filter(family => !used.includes(family) && !recent.includes(family));
    const options = available.length ? available : families.filter(family => !used.includes(family));
    const family = options[Math.floor(Math.random()*options.length)];
    const historyKey = deckKey + ':' + family;
    const group = list.filter(q => q.family === family);
    let past = S.used[historyKey] || [];
    if (past.length >= group.length) past = [];
    const variants = group.filter(q => !past.includes(q.id));
    const chosen = variants[Math.floor(Math.random()*variants.length)];
    S.used[historyKey] = [...past, chosen.id];
    const ix = list.indexOf(chosen),q=list[ix],choices=q.choices.slice();for(let j=choices.length-1;j>0;j--){const k=Math.floor(Math.random()*(j+1));[choices[j],choices[k]]=[choices[k],choices[j]]}S.used[deckKey]=[...used,family];save();active={q,level,topic,choices};wrong=0;assisted=false;renderQuiz();$('quizModal').classList.remove('hidden')}
  function flagLabel([red, blue]) {
    return red + ' kırmızı, ' + blue + ' mavi bayrak';
  }
  function percentBoard(percent) {
    if (!percent) return '';
    const squares = Array.from({length:100}, (_, i) => i < percent ? '<i class="painted"></i>' : '<i></i>');
    return '<div class="percent-board"><div aria-hidden="true">'+squares.join('')+'</div><span><b>%'+percent+'</b>Renkli kareler destekleyenlerin payını gösteriyor. Tüm tablo 100 eş parçadan oluşuyor.</span></div>';
  }
  function flagBoard(flags) {
    if (!flags) return '';
    const rows = flags.map(count => '<div>' + '<i></i>'.repeat(count) + '</div>');
    return '<figure class="flag-board" role="img" aria-label="'+flagLabel(flags)+'">'+rows.join('')+'</figure>';
  }
  function renderQuiz(message='',kind=''){const q=active.q,unit=active.level;$('cancelQuiz').textContent=active.resolved?'Kapat':'Vazgeç';$('quizTag').textContent=`${chapterTopic(S.round).code} · ${unit==='easy'?'KOLAY':unit==='medium'?'ORTA':'ZOR'}`;$('quizBody').innerHTML=`${percentBoard(q.grid)}${flagBoard(q.flags)}<div class="quiz-evidence" ${q.exhibit ? '' : 'hidden'}>${q.exhibit ? '<b>'+esc(q.exhibit.title)+'</b>'+q.exhibit.rows.map(row=>'<div>'+esc(row)+'</div>').join('') : ''}</div><p class="question">${esc(q.prompt)}</p><div class="answer-grid">${active.choices.map((v,i)=>`<button class="answer" data-letter="${'ABCD'[i]}" data-answer="${i}" ${wrong>=2?'disabled':''}>${esc(v)}</button>`).join('')}</div><div class="quiz-actions"><button id="hintBtn" ${active.resolved||assisted||wrong>0?'disabled':''}>Yol gösteren ipucu</button><span class="muted">Yanlış cevapta 5 destek puanı rakibe geçer.</span></div>${message?`<div class="${kind}">${esc(message)}</div>`:''}`;$('quizBody').querySelectorAll('[data-answer]').forEach(b=>b.addEventListener('click',()=>answer(Number(b.dataset.answer))));$('hintBtn').addEventListener('click',()=>{assisted=true;renderQuiz('İpucu: '+q.hint,'hint')}) }
  function showReaction(win, amount, round, final = false) {
    const modal = document.querySelector('.overlay:not(.hidden) .modal');
    if (!modal) return;
    const stage = document.createElement('div');
    stage.className = 'reaction ' + (win ? 'win' : 'miss');
    stage.setAttribute('role','status');
    stage.style.backgroundImage = 'linear-gradient(#29183222,#29183266),url("' + scenery[round === 11 ? 3 : Math.floor(round/4)] + '")';
    const lines = ['Çaylar benden, hesap senden!', 'Bahçem çiçek açtı!', 'Rüzgâr senden yana!', 'Tam üstüne oturdu!', 'Hasadın bereketli çıktı!', 'Tahtaya bir yıldız koydum!', 'Milim şaşmadın!', 'Kooperatif seni alkışlıyor!', 'Meydanın nabzı yükseldi!', 'Oyların hamur gibi kabardı!', 'Bal gibi cevap!', 'Son sandığa kadar yarışalım!'];
    const replies = ['Bu tur benim! Rövanşa var mısın?', 'Biraz öne geçtim!', 'Sandık daha kapanmadı!', 'Sıra sende, meydan hazır!'];
    const line = final ? (win ? 'Tebrikler, meydan senin!' : 'Yine beklerim, adayım!')
      : win ? lines[round] : replies[(round + wrong + S.turn) % replies.length];
    stage.innerHTML = `<div class="actor left"></div><div class="exchange"><strong>${win?'+':'−'}${amount} destek</strong><p><b>${esc(rivals[round][0])}</b>${esc(line)}</p></div><div class="actor right"></div>`;
    const player = $('playerFighter').cloneNode();
    player.removeAttribute('id');
    const rival = $('rivalFighter').parentElement.cloneNode(true);
    rival.firstElementChild.removeAttribute('id');
    stage.querySelector('.left').append(player);
    stage.querySelector('.right').append(rival);
    if (win && !P.reduceMotion) {
      for (let i=0; i<(final ? 32 : 14); i++) {
        const chip = document.createElement('i');
        chip.style.left = (i*37 % 99)+'%';
        chip.style.animationDelay = (i%7)*.09+'s';
        stage.append(chip);
      }
    }
    if (modal.closest('#quizModal')) $('quizBody').prepend(stage);
    else modal.prepend(stage);
    modal.scrollTop = 0;
  }

  function answer(i){if(!active||active.resolved||wrong>=2)return;const q=active.q;if(active.choices[i]===q.answer){applyCorrect();return}wrong++;const penalty=Math.min(5,S.own);S.own-=penalty;S.rival+=penalty;if(wrong===2||S.own===0){active.resolved=true;recordQuestion('Tekrar et')}S.log.unshift(`Yanlış yanıt: ${penalty} destek puanı rakibe geçti. Hamle yapılmadı.`);save();renderGame();if(S.own===0){$('quizModal').classList.add('hidden');active=null;disqualify();showReaction(false,penalty,S.round,true);return}if(wrong===1){assisted=true;renderQuiz('Yanlış yanıt. '+q.hint,'hint')}else{renderQuiz('İkinci yanıt da yanlış. Bu hamle uygulanmadı. Çözüm: '+q.solution,'solution')}showReaction(false,penalty,S.round) }
  function applyCorrect(){active.resolved=true;let gain=rewards[active.level];if(assisted)gain=Math.max(1,Math.round(gain*.75));gain=Math.min(gain,S.rival);S.rival-=gain;S.own+=gain;S.score+=gain;S.turn++;recordQuestion(assisted?'İpucuyla doğru':'İlk denemede doğru');S.log.unshift(`Doğru yanıt: ${gain} destek puanı rakipten sana geçti${assisted?' (ipucuyla, azaltılmış hamle gücü)':''}.`);const explanation=active.q.solution;if(S.rival===0){active=null;$('quizModal').classList.add('hidden');const finished=S.round;finishChapter(explanation);showReaction(true,gain,finished,true);return}save();renderQuiz(`Doğru! ${explanation} ${gain} destek puanı rakipten sana geçti.`,'solution');showReaction(true,gain,S.round);$('quizBody').querySelectorAll('.answer').forEach(b=>b.disabled=true);$('quizBody').insertAdjacentHTML('beforeend','<div class="quiz-actions"><button id="continueBtn" class="primary">Devam et</button></div>');$('continueBtn').addEventListener('click',()=>{active=null;$('quizModal').classList.add('hidden');renderGame();notice(`Hamle tamamlandı. ${gain} destek puanı kazandın.`)}) }
  function disqualify(){S.lost=true;save();showOverlay(`<div class="label">ADAYLIK ONAYLANMADI</div><h2>Destek puanın sıfıra indi.</h2><p>Bu mahallede seçime giremedin. İstersen aynı bölümü yeniden deneyebilirsin. Soru defterin ve önceki mahallelerin korunur.</p><button id="retryChapter" class="primary">Mahalle kampanyasını yeniden dene</button> <button data-overlay-screen="map">Haritayı gör</button>`);$('retryChapter').onclick=()=>{S.lost=false;S.own=50;S.rival=50;S.turn=0;S.log.unshift('Mahalle kampanyası yeniden başladı.');save();$('dynamicOverlay').classList.add('hidden');screen('game')};wireOverlayNav()}
  function finishChapter(solution = '') {
    const finished = S.round;
    if (S.done.includes(finished)) return;
    S.done.push(finished);
    S.won = S.done.length === rivals.length;
    if (!S.won) {
      S.round = rivals.findIndex((_, index) => !S.done.includes(index));
      S.own = S.rival = 50;
      S.turn = 0;
    }
    const message = rivals[finished][0] + ' ile düelloyu kazandın.';
    S.log.unshift(message);
    save();
    $('trophyCount').textContent = S.done.length;
    showOverlay(`<header class="gazette"><small>ÇINARLI KÖY GAZETESİ · SAYI ${finished+1}</small><h2>${esc(message)}</h2><p>${esc(rivals[finished][0])} meydandan seslendi: “${esc(rivals[finished][3])}”</p></header>${solution ? '<details><summary>Son sorunun çözümü</summary><p>'+esc(solution)+'</p></details>' : ''}<p>${finished%4===3 ? esc(areas[Math.floor(finished/4)].name)+' tamamlandı.' : esc(chapterTopic(finished).title)+' konusunda sıradaki aday seni bekliyor.'}</p><button id="nextBtn" class="primary">${S.won?'Mazbatayı al':'Sıradaki: '+esc(rivals[S.round][0])}</button> <button data-overlay-screen="map">Haritayı gör</button>`);
    $('nextBtn').onclick = () => {
      $('dynamicOverlay').classList.add('hidden');
      if (S.won) certificate(); else resumeChapter();
    };
    wireOverlayNav();
  }
  function showOverlay(html){$('dynamicOverlay').innerHTML=`<article class="modal">${html}</article>`;$('dynamicOverlay').classList.remove('hidden')}
  function wireOverlayNav(){$('dynamicOverlay').querySelectorAll('[data-overlay-screen]').forEach(b=>b.onclick=()=>{$('dynamicOverlay').classList.add('hidden');screen(b.dataset.overlayScreen)})}
  function certificate(){screen('menu');showOverlay(`<div class="certificate"><div class="label">ÇINARLI KÖYÜ · KAMPANYA TAMAMLANDI</div><h1>Seçim Mazbatası</h1><p>Üç mahallede 12 adayla yarışıp matematik sorularını çözerek kampanyasını tamamlayan</p><div class="cert-name">${esc(S.name)}</div><p>Bizim Köyün Muhtarı seçilmiştir.</p><div class="seal">KÖY SEÇİMİ</div><p class="muted">Bu mazbata oyun hatırasıdır; resmî belge değildir.</p><button id="printBtn">Mazbatayı yazdır</button> <button data-overlay-screen="map">Haritaya dön</button></div>`);$('printBtn').onclick=()=>window.print();wireOverlayNav()}
  function reset(){if(!confirm('Oyunun ilerlemesi, soru geçmişi ve mazbata silinip yeni oyun açılacak. Sıfırlansın mı?'))return;try{localStorage.removeItem(KEY);localStorage.removeItem(OLD)}catch{}S=fresh();active=null;$('settingsModal').classList.add('hidden');$('reviewOnly').checked=false;$('dynamicOverlay').classList.add('hidden');$('quizModal').classList.add('hidden');renderMenu();screen('menu');notice('Yeni oyun hazır.')}
  function applyPrefs(){document.documentElement.classList.toggle('large-ui',!!P.largeText);document.documentElement.classList.toggle('reduce-motion',!!P.reduceMotion);$('bgMusic').volume=P.volume;$('settingsVolume').value=Math.round(P.volume*100);$('volumeValue').textContent=Math.round(P.volume*100)+'%';$('largeText').checked=!!P.largeText;$('reduceMotion').checked=!!P.reduceMotion}
  function musicToggle(){const a=$('bgMusic');if(a.paused){a.play().then(()=>{$('musicBtn').textContent='♫ Müzik: Açık'}).catch(()=>notice('Müzik dosyası açılamadı; oyuna devam edebilirsin.'))}else{a.pause();$('musicBtn').textContent='♫ Müzik'}}function startMusic(){const a=$('bgMusic');a.volume=P.volume;a.play().then(()=>{$('musicBtn').textContent='♫ Müzik: Açık'}).catch(()=>{})}
  $('startGame').onclick=start;document.querySelectorAll('[data-screen]').forEach(b=>b.addEventListener('click',()=>screen(b.dataset.screen)));document.querySelectorAll('[data-gender]').forEach(b=>b.onclick=()=>{S.gender=b.dataset.gender;updatePoster();document.querySelectorAll('[data-gender]').forEach(x=>x.classList.toggle('selected',x===b));save()});$('regions').addEventListener('click',e=>{const b=e.target.closest('[data-candidate]');if(!b||b.disabled)return;const i=Number(b.dataset.candidate);if(i!==S.round||S.done.includes(i))return;if(!S.name){screen('menu');$('nameInput').focus();return}resumeChapter()});document.querySelectorAll('[data-level]').forEach(b=>b.onclick=()=>selectLevel(b.dataset.level));function cancelQuiz(){if(!active)return;const resolved=active.resolved;if(wrong&&!resolved){recordQuestion('Yarım kaldı');save()}$('quizModal').classList.add('hidden');active=null;if(resolved){resumeChapter();return}notice(wrong?'Soru iptal edildi. Önceki yanlış yanıtların puan etkisi geri alınmadı.':'Soru iptal edildi; puan değişmedi.')}$('cancelQuiz').onclick=cancelQuiz;$('settings').onclick=()=>$('settingsModal').classList.remove('hidden');$('closeSettings').onclick=()=>$('settingsModal').classList.add('hidden');$('settingsModal').onclick=e=>{if(e.target===$('settingsModal'))$('settingsModal').classList.add('hidden')};$('settingsVolume').oninput=e=>{P.volume=Number(e.target.value)/100;$('bgMusic').volume=P.volume;$('volumeValue').textContent=e.target.value+'%';savePrefs()};$('largeText').onchange=e=>{P.largeText=e.target.checked;applyPrefs();savePrefs()};$('reduceMotion').onchange=e=>{P.reduceMotion=e.target.checked;applyPrefs();savePrefs()};$('musicBtn').onclick=musicToggle;$('medals').onclick=()=>{screen('map');notice(`${S.done.length} / 12 bölüm tamamlandı.`)};$('reset').onclick=reset;$('resetFromSettings').onclick=reset;$('quizModal').onclick=e=>{if(e.target===$('quizModal'))cancelQuiz()};document.addEventListener('keydown',e=>{if(e.key==='Escape'){$('settingsModal').classList.add('hidden');if(!$('quizModal').classList.contains('hidden'))cancelQuiz()}});
  $('reviewOnly').onchange=renderBook;
  const dust = document.createElement('div');
  dust.className = 'sunlight';
  dust.setAttribute('aria-hidden','true');
  for (let i=0; i<24; i++) {
    const mote = document.createElement('i');
    mote.style.left = (i*37%100)+'%';
    mote.style.top = (20+i*17%73)+'%';
    mote.style.animationDelay = -(i*0.73)+'s';
    mote.style.animationDuration = (5+i%6)+'s';
    dust.append(mote);
  }
  document.querySelector('.arena').append(dust);
  load();renderMenu();renderMap();renderBook();if(S.won)certificate();else if(S.name)resumeChapter();
})();
