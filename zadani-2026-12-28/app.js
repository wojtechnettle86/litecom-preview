'use strict';
const content = window.LITECOM_CONTENT;
const params = new URLSearchParams(location.search);
let page = params.get('stranka') || 'uvod';
if (page === 'jak-pracujeme' && location.hash === '#testy') page = 'testy';
if (page === 'treninky') page = 'tréninky';
const main = document.querySelector('main');
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const rich = s => esc(s).replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>').replace(/\n/g, '<br>');
const url = (slug, topic) => {
  const q = new URLSearchParams({stranka:slug});
  for (const [k,v] of params) if (/^utm_(source|medium|campaign|content|term)$/.test(k)) q.set(k,v);
  if(topic) q.set('tema',topic);
  return `?${q}`;
};
const a = (slug,label,cls='button',topic) => `<a class="${cls}" href="${esc(url(slug,topic))}">${esc(label)} <span aria-hidden="true">↗</span></a>`;
const primary = 'Domluvit úvodní konzultaci';
function photo(key,alt,cls='wide-photo',sizes='(max-width:800px) 100vw, 1050px'){
 const image=window.LITECOM_MEDIA[key];if(!image?.available)return '';
 return `<img class="${cls}" data-photo-id="${image.id}" src="assets/${key}-1200.webp" srcset="assets/${key}-640.webp 640w, assets/${key}-1200.webp 1200w" sizes="${sizes}" width="${image.width}" height="${image.height}" alt="${esc(alt)}" loading="lazy">`;
}
const services = [
 ['rizeni-a-organizace-firmy','Řízení a organizace firmy','Všechno stojí na vás.','Když něco neohlídáte, neudělá se to.','rizeni'],
 ['vedeni-lidi-a-komunikace','Vedení lidí a komunikace','Lidé nepracují samostatně.','Úkoly opakujete a problémy se vracejí.','vedeni'],
 ['obchod-a-ziskovost','Obchod a ziskovost','Práce přibývá, zisk ne.','Výsledky neodpovídají tomu, kolik času a energie do firmy vkládáte.','obchod'],
 ['rozvoj-firmy','Rozvoj firmy a předávání vedení','Na rozvoj nezbývá čas.','Každodenní provoz vám bere prostor na vlastní vizi.','rozvoj']
];
const serviceDescriptions=['Vneste do firmy řád, jasné odpovědnosti a funkční systém.','Naučte se vést tým tak, aby rozuměl svým úkolům, přebíral odpovědnost a dosahoval výsledků.','Podívejte se na to, co brzdí obchod, efektivitu a finanční výsledky.','Získejte prostor pro rozvoj firmy, nebo ji připravte na další generaci vedení.'];
const tests = [
 ['test-majitele','Test majitele firmy','Jak zvládáte řízení svého podnikání?','Cca 10 minut · 30 otázek','analyza-firmy'],
 ['velky-test-firmy','Velký test firmy','Projděte hlavní oblasti fungování organizace.','Cca 20 minut','velky-test-firmy'],
 ['test-vedouciho-pracovnika','Test řídicích schopností','Jak vedete lidi k výsledkům?','Cca 10 minut','test-vedouciho-pracovnika'],
 ['test-obchodnika','Prodejní test','Jak přistupujete k prodeji a získávání obchodních příležitostí?','Cca 4 minuty · Výsledek ihned','test-obchodnika'],
 ['komunikacni-test','Komunikační test','Podívejte se na svůj způsob komunikace z jiného úhlu.','','komunikacni-test'],
 ['test-samostatnosti','Test samostatnosti firmy','Nakolik firma určuje váš čas?','Cca 5 minut','test-samostatnosti'],
 ['test-finance','Test finančních schopností','Jak přistupujete k finančním výsledkům podnikání?','Výsledek ihned po vyplnění','test-finance'],
 ['chyby-vlastniku-firem','15 chyb vlastníků firem','Které chyby mohou brzdit právě vaši firmu?','3 otázky · Přehled e-mailem zdarma','chyby-vlastniku-firem']
];
const refs = [
 ['KPK Autoopravna','Martin Práchynský','Téměř dvojnásobný výkon při stejném počtu lidí.','12640-martin-prachynsky','rizeni','martin-prachynsky.webp'],
 ['HUNGARO WINE','Robert Filiczký','Jasnější odpovědnosti a fungující finanční i pracovní plánování.','9135-robert-filiczky','vedeni','assets/reference-hungaro.webp'],
 ['TANKER','Pavel Pinter','20 → 65 mil. Kč v obratu','10626-pavel-pinter','obchod','assets/reference-tanker.webp'],
 ['Kovovýroba Kaván','Jiří Kaván','Rekordní zisk v roce 2025 a více prostoru mimo práci.','12614-jiri-kavan','rozvoj','jiri-kavan.png'],
 ['AUTOGARD','Milan Plhák','+12 % tržeb meziročně','12612-milan-plhak','predani','milan-plhak.webp'],
 ['Briol','Hana Havranová','Zisk vyšší řádově o 10 %','12680-hana-havranova','predani','hana-havranova.webp']
];
const sourceLink = (path,label) => `<a class="text-link" href="https://www.litecom.cz/cs/${path}">${esc(label)} <span aria-hidden="true">↗</span></a>`;

const autogard={
 slug:'autogard-predani-firmy',client:'Milan Plhák',company:'AUTOGARD spol. s r.o.',
 source:'https://www.litecom.cz/cs/case-study/12612-milan-plhak',
 quote:'Já jsem dostal profesionální péči, která mi pomohla k jistotě kroků, které jsem podnikl, ke klidu, který teď zažívám',
 title:'Předat firmu synům. S přípravou a větším klidem.',
 description:'Milan Plhák připravoval předání rodinné firmy. S Litecomem se zaměřil na organizaci a nápravu chyb. Ve své referenci popisuje předání vedení synům i více volného času.',
 image:'reference-autogard.webp'
};
function storyPage(){return `${intro('Příběh klienta',autogard.title,'Milan Plhák · AUTOGARD spol. s r.o. · Popůvky u Brna')}<section class="wrap section" style="padding-top:15px"><img class="autogard-detail-photo" src="${autogard.image}" alt="Výrobek firmy AUTOGARD — fotografie z původní reference" width="725" height="320"><div class="detail-grid" style="margin-top:40px"><div class="detail-content"><section><h2 style="font-size:35px">Připravit předání rodinné firmy.</h2><p>Zakladatel plánoval předat vedení synům. Současně odcházela do důchodu jeho manželka. Chtěl zajistit plynulou změnu a dořešit organizační nedostatky.</p></section><section><h2 style="font-size:35px">Organizace a příprava nástupnictví.</h2><p>Spolupráce s Pepou Orálkem začala v listopadu 2024. Zaměřila se na přípravu předání, pravidla organizace a nápravu nalezených chyb.</p></section><section><h2 style="font-size:35px">Předané vedení. Více klidu.</h2><p>Plhák uvádí předání vedení synům i manželčiny pozice, větší jistotu a více volného času. Ve vyjádření z prosince 2025 také zmiňuje meziroční růst tržeb o 12 %.</p><p class="form-note">Jde o klientovo hodnocení vlastní spolupráce, nikoli záruku výsledků dalších firem.</p></section><p class="form-note">Redakčně zkráceno z reference zveřejněné na Litecom.cz dne 16. 7. 2026. Klientovo vyjádření je datované 3. 12. 2025.</p><a class="text-link" href="${autogard.source}" target="_blank" rel="noopener">Přečíst původní referenci ↗</a></div><aside class="detail-aside"><dl><dt>Klient</dt><dd>${autogard.client}</dd><dt>Firma</dt><dd>${autogard.company}</dd><dt>Zaměření firmy</dt><dd>Parkovací a přístupové systémy</dd><dt>Téma spolupráce</dt><dd>Předání vedení a organizace firmy</dd><dt>Začátek spolupráce podle reference</dt><dd>Listopad 2024</dd></dl>${a('kontakt','Řeším podobnou situaci','button','predani-firmy')}</aside></div><div style="margin-top:35px">${a('reference','Zpět na přehled příběhů','text-link')}</div></section>`;}

// Only content and component composition change here. Styling comes from the original preview.
const intro=(label,title,body='')=>`<section class="wrap page-intro"><div class="breadcrumb"><a href="${esc(url('uvod'))}">Úvod</a> / ${esc(label)}</div><h1>${esc(title)}</h1>${body?`<p class="lead">${rich(body)}</p>`:''}</section>`;
const section=(title,body,background='')=>`<section class="section ${background}"><div class="wrap">${title?`<div class="section-heading"><h2>${title}</h2></div>`:''}${body}</div></section>`;
const context=services.find(s=>s[0]===page);
const relatedRefs={'rizeni-a-organizace-firmy':[0],'vedeni-lidi-a-komunikace':[1],'obchod-a-ziskovost':[2],'rozvoj-firmy':[3],'predani-firmy':[4,5]};
function refCard(r,home=false){
 const notes={TANKER:'Přibližný obrat v roce 2018 a 2024. Tým se přitom rozšířil z 8 na 10 lidí.',AUTOGARD:'Připravil firmu na předání synům a získal více času i klidu.',Briol:'Získala systém plánování, větší jistotu v řízení a upravila cenotvorbu i obchod.'};
 const media=r[5]?`<img class="reference-card-media${r[0]==='TANKER'?' reference-card-contain':''}" src="${r[5]}" alt="Fotografie z původní reference ${esc(r[0])}" loading="lazy">`:`<div class="placeholder-visual reference-card-media reference-card-media-text" aria-hidden="true"><span>${esc(r[0])}</span></div>`;
 return `<article class="placeholder-card real-reference-card" data-category="${r[4]}">${media}<div class="placeholder-body">${home?'':`<p class="client-company">${esc(r[0])} · ${esc(r[1])}</p>`}<h3>${esc(r[2])}</h3>${home?`<p>${esc(notes[r[0]]||'')}</p>`:''}${sourceLink('case-study/'+r[3],'Přečíst příběh')}</div></article>`;
}
function teamCards(){
 const people=[['Josef Orálek','Zakladatel a konzultant','tym-josef.webp','602555088','602 555 088','josef.oralek@litecom.cz'],['Michaela Orálková','Konzultantka a obchodní zástupkyně','tym-portret-13.webp','602578947','602 578 947','obchod@litecom.cz'],['Sophie Musilová','Finance a personalistika','tym-portret-11.webp','725791210','725 791 210','finance@litecom.cz'],['Petr Musil','Marketing a PR','tym-petr.webp','777511208','777 511 208','marketing@litecom.cz'],['Christos Busios','Obchodní zástupce a kontakt pro komunikační tréninky','tym-portret-4.webp','776779399','776 779 399','komunikace@litecom.cz']];
 return `<div class="team-grid">${people.map(p=>`<article class="team-card"><div class="team-portrait"><img src="${p[2]}" alt="${p[0]}" loading="lazy" width="470" height="705"></div><div class="team-card-copy"><h3>${p[0]}</h3><p>${p[1]}</p><a class="team-phone" href="tel:+420${p[3]}">${p[4]}</a><div class="team-emails"><a href="mailto:${p[5]}">${p[5]}</a></div></div></article>`).join('')}</div>`;
}
function testCards(items,home=false){
 const descriptions={
  'test-majitele':'Zjistěte, jak přistupujete k rozhodování, vedení lidí a řízení podnikání.',
  'velky-test-firmy':'Projděte hlavní oblasti fungování organizace a podívejte se, čemu věnovat pozornost.',
  'test-samostatnosti':'Jaký máte vliv na vlastní podnikání a nakolik firma určuje váš čas?',
  'chyby-vlastniku-firem':'Tři otázky, které vás přivedou k přehledu častých chyb majitelů firem v náročných obdobích.',
  'test-vedouciho-pracovnika':'Prověřte svůj přístup k vedení lidí, pravidlům a řízení.',
  'komunikacni-test':'Podívejte se na to, jak komunikujete v běžných i náročných situacích.',
  'test-obchodnika':'Jak přistupujete k prodeji, odmítnutí a získávání obchodních příležitostí?',
  'test-finance':'Zamyslete se nad vlastní schopností vytvářet a řídit finanční výsledky podnikání.'
 };
 return `<div class="test-grid">${items.map(t=>`<article class="test-card">${home?photo({'test-majitele':'testy','test-vedouciho-pracovnika':'test-samostatnosti','chyby-vlastniku-firem':'test-obchodnika'}[t[0]],'','test-card-image'):''}<h3>${esc(t[1])}</h3><p>${esc(home?t[2]:descriptions[t[0]])}</p>${!home&&t[3]?`<p class="form-note">${esc(t[3])}</p>`:''}${a(t[0],t[0]==='chyby-vlastniku-firem'?'Získat přehled':'Spustit test')}</article>`).join('')}</div>`;
}
function serviceCards(problem=false){return reviewServiceCards(problem);}
const videoConfig={postup:{poster:'01_jak_pracujeme',title:'Jak pracujeme',duration:'5:37',src:'assets/video/01_jak_pracujeme.mp4'},diagnostika:{poster:'02_uvodni_sluzba',title:'Proč začínáme diagnostikou',duration:'1:51',src:'assets/video/02_uvodni_sluzba.mp4'},pepa:{poster:'03_pepa_pribeh',title:'Proč jsem založil Litecom',duration:'2:38',src:'assets/video/03_pepa_pribeh.mp4'},ucel:{poster:'04_ucely_litecomu',title:'Proč Litecom existuje',duration:'7:18',src:'assets/video/04_ucely_litecomu.mp4'}};
Object.assign(videoConfig,window.LITECOM_VIDEOS||{});
function video(key){const v=videoConfig[key];return `<figure class="video-block" style="margin:0"><div class="video-poster"><img src="assets/video_postery/${v.poster}.jpg" width="1280" height="720" alt="Náhled videa ${esc(v.title)}" loading="lazy">${v.src?`<button class="play" type="button" data-video="${key}" aria-label="Přehrát: ${esc(v.title)}">▶</button>`:''}</div><figcaption class="video-caption">${esc(v.title)} <small>· ${v.duration}</small></figcaption>${v.src?'':'<p class="video-note">Náhled · webové video bude doplněno.</p>'}</figure>`;}
function form(kind='consultation'){
 const training=kind==='training',label=training?'Mám zájem o komunikační trénink':page==='predani-firmy'?'Probrat předání firmy':primary;
 return `<form class="contact-form" data-kind="${kind}" novalidate><p class="form-note">Testovací režim. Údaje se nikam neodesílají ani neukládají.</p><div class="field"><label>Jméno a příjmení *<input name="name" autocomplete="name" required maxlength="160"></label></div>${training?'<div class="field"><label>Firma *<input name="company" autocomplete="organization" required maxlength="160"></label></div>':''}<div class="form-row"><div class="field"><label>E-mail${training?' *':''}<input name="email" type="email" autocomplete="email" maxlength="200" ${training?'required':''}></label></div><div class="field"><label>Telefon${training?' *':''}<input name="phone" type="tel" autocomplete="tel" maxlength="30" ${training?'required':''}></label></div></div>${training?'':'<p class="form-note">Stačí e-mail nebo telefon.</p>'}<div class="field"><label>${training?'Co byste chtěli v komunikaci zlepšit?':'Co právě řešíte?'} (nepovinné)<textarea name="message" rows="3" maxlength="4000"></textarea></label></div><p class="form-note">${training?'Odesláním zájmu ještě není rezervace místa potvrzena.':'Poptávka není potvrzením termínu konzultace.'} <a href="https://www.litecom.cz/cs/ochrana-osobnich-udaju-gdpr">Informace o zpracování osobních údajů.</a></p><button class="button navy" type="submit">${label} <span aria-hidden="true">↗</span></button><p class="form-status" role="status" aria-live="polite"></p></form>`;
}
function home(){
 const variant=params.get('hero')==='b'?'b':'a';
 const steps=[['Zmapujeme situaci.','Podíváme se na vaši firmu s nadhledem.'],['Najdeme příčinu.','Oddělíme skutečný problém od jeho následků.'],['Pracujeme na změně.','Společně se pustíme do nápravy.'],['Trénujeme.','Rozvíjíme schopnosti potřebné pro každodenní řízení.']];
 return `<section class="hero-photo" aria-label="Litecom — úvod"><img class="hero-photo-image" src="assets/hero-${variant}-1600.webp" srcset="assets/hero-${variant}-800.webp 800w, assets/hero-${variant}-1600.webp 1600w, assets/hero-${variant}-2200.webp 2200w" sizes="(max-width:800px) 100vw, 74vw" alt="${variant==='a'?'Josef Orálek u pracovního stolu.':'Josef Orálek s otevřenými pažemi u pracovního stolu.'}" width="2200" height="1360" fetchpriority="high"><div class="hero-photo-shade" aria-hidden="true"></div><div class="wrap hero-photo-content"><h1>Ať vaše <span>firma</span> funguje.<br>I když nejste u všeho.</h1><p>Pomáháme majitelům firem najít, co brzdí jejich podnikání, a <strong>zlepšit řízení firmy</strong>, vedení lidí i obchod. Abyste měli prostor na rozvoj, ne jen na řešení problémů.</p><div class="hero-photo-actions">${a('kontakt',primary)}${a('reference','Příběhy klientů','text-link')}</div></div></section>`+
 `<section class="homepage-stats zadani-stats" aria-label="Litecom v číslech"><div class="wrap"><dl class="stats-grid">${[['16','let zkušeností'],['857','revitalizovaných firem'],['95 %','spokojených klientů'],['3 933','konzultací']].map(s=>`<div><dt>${s[1]}</dt><dd>${s[0]}</dd></div>`).join('')}</dl></div></section>`+
 section('Poznáváte svoji firmu?',serviceCards(true)+`<div class="more-ref">${a('s-cim-pomahame','S čím vám pomůžeme','button review-emphasis')}</div>`,'paper')+
 `<section class="wrap section process-layout"><div class="process-intro"><h2>Rady jsou začátek.<br>Změna je cíl.</h2><p class="lead">Pomůžeme vám najít skutečnou příčinu a osvojit si dovednosti, díky kterým změnu zvládnete i udržíte.</p><div class="zadani-video-small">${video('postup')}</div></div><div class="steps">${steps.map((s,i)=>`<div class="step"><span>0${i+1}</span><div><h3>${s[0]}</h3><p>${s[1]}</p></div></div>`).join('')}</div><div class="center-action">${a('jak-pracujeme','Jak probíhá spolupráce','button review-emphasis')}</div></section>`+
 `<section class="homepage-stories"><div class="section" id="pribehy"><div class="wrap"><div class="section-heading"><h2>Co se podařilo našim klientům.</h2></div><div class="reference-grid homepage-reference-grid">${[refs[2],refs[4],refs[5]].map(r=>refCard(r,true)).join('')}</div><div class="more-ref">${a('reference','Další příběhy klientů','button')}</div></div></div></section>`+
 `<section class="section home-consultation"><img class="consultation-background" src="assets/hero-${variant}-1600.webp" alt="" loading="lazy"><div class="wrap"><h2>Začněme tím, co právě řešíte.</h2><p class="lead">Povíte nám, co se ve vaší firmě děje a co chcete změnit. Společně probereme vaši situaci a domluvíme se, jaký další krok má smysl.</p><div class="consultation-video">${video('diagnostika')}</div><p class="form-note">Video vysvětluje případnou navazující diagnostickou službu. První konzultace je samostatný krok.</p><div class="center-action">${a('kontakt',primary)}</div></div></section>`+
 `<section class="paper section"><div class="wrap about-grid"><div>${video('pepa')}</div><div class="about-copy"><h2>Pepa Orálek ví, jaké to je být na vašem místě.</h2><p class="lead">Sám zažil období, kdy mu podnikání přerůstalo přes hlavu. Našel cestu ven a dnes se svým týmem pomáhá ostatním majitelům zvládat jejich vlastní výzvy.</p>${a('o-litecomu','Poznat Pepu a jeho tým','text-link')}</div></div></section>`+
 `<section class="wrap section homepage-tests"><div class="section-heading tests-intro"><h2>Zjistěte, kde máte prostor ke zlepšení.</h2></div>${testCards([tests[0],tests[2],tests[7]],true)}<div class="more-ref">${a('testy','Všechny testy','text-link')}</div></section>`+
 section('',`<div class="two-column"><div><h2>Co byste chtěli ve své firmě změnit?</h2><p class="lead">Udělejte první krok. Ozvěte se nám a probereme, co potřebujete.</p>${photo('spoluprace','Tým Litecomu při práci u stolu','contact-portrait')}<p>Nebo zavolejte: <a class="text-link" href="tel:+420602578947">602 578 947</a></p></div>${form()}</div>`,'paper');
}
function cta(label){
 if(label==='Předávání rodinné firmy')return a('predani-firmy',label,'text-link');
 if(label==='Přečíst zkušenost klienta')return sourceLink('case-study/9135-robert-filiczky',label);
 if(label==='Přečíst příběh')return(relatedRefs[page]||[]).map(i=>sourceLink('case-study/'+refs[i][3],label)).join(' ');
 if(label.includes('trénink'))return page==='komunikacni-trenink'?'<a class="button" href="#zajem">Mám zájem o komunikační trénink ↗</a>':a('komunikacni-trenink',label,'text-link');
 if(label.includes('kariera@'))return '<a class="button" href="mailto:kariera@litecom.cz">Napsat na kariera@litecom.cz ↗</a>';
 return a('kontakt',label,'button',page);
}
function blocks(data){return data.blocks.map(b=>b.type==='heading'?`<h2${b.text==='Pomoc, kterou jsem sám potřeboval.'?' id="pepa-oralek"':b.text==='Jsme lidé, se kterými budete mluvit.'?' id="lide"':''}>${esc(b.text)}</h2>${page==='komunikacni-trenink'&&b.text==='Podívejte se, jak to probíhá v praxi.'?trainingGallery():''}`:b.type==='paragraph'?`<p>${rich(b.text)}</p>`:b.type==='list'?`<ul>${b.items.map(t=>`<li>${rich(t)}</li>`).join('')}</ul>`:`<div class="zadani-action">${cta(b.text)}</div>`).join('');}
function consultation(title='Začněme tím, co právě řešíte.',copy='Při první konzultaci probereme vaši situaci a domluvíme se, jaký další krok má smysl.'){return section('',`<div class="two-column"><div><h2>${title}</h2><p class="lead">${esc(copy)}</p><a class="text-link" href="tel:+420602578947">602 578 947</a></div>${form()}</div>`,'paper');}
// Approved copy is grouped by its own headings; reuse homepage columns and section rhythm.
function detailSections(items,imageKey='',imageAlt=''){
 const groups=[];
 for(const item of items){if(item.type==='heading'||!groups.length)groups.push([]);groups.at(-1).push(item);}
 return groups.map((group,i)=>{
  if(i===0&&imageKey)return `<section class="section detail-section"><div class="wrap about-grid"><div class="about-copy">${blocks({blocks:group})}</div><div>${photo(imageKey,imageAlt,'detail-photo')}</div></div></section>`;
  if(group[0].text==='Podívejte se, jak to probíhá v praxi.')return section('',blocks({blocks:group}));
  const heading=group[0].type==='heading'?group[0]:null;
  return `<section class="section detail-section ${i%2?'paper':''}"><div class="wrap ${heading?'two-column':''}">${heading?`<div><h2>${esc(heading.text)}</h2></div>`:''}<div class="detail-copy">${blocks({blocks:heading?group.slice(1):group})}</div></div></section>`;
 }).join('');
}
function workshopPage(){return intro('Workshopy a tréninky','Workshopy Litecomu','Aktuální termíny a možnosti účasti rádi upřesníme.')+section('',`<div class="about-grid"><div class="about-copy"><h2>Praktická práce a trénink.</h2><p>Fotografie z akcí Litecomu.</p>${a('komunikacni-trenink','Možnosti tréninku')}</div>${photo('workshop-2','Praktická práce na akci Litecomu','detail-photo')}</div>`)+section('',`<div class="training-grid">${photo('trenink-galerie-3','Účastníci v sále na akci Litecomu','detail-photo')}${photo('workshop-3','Skupinový snímek účastníků akce Litecomu','detail-photo')}</div>`);}
function detail(){
 const d=content[page];if(!d)return intro('Stránka nenalezena','Tudy cesta nevede.')+section('',a('uvod','Zpět na úvod'));
 const existing={'jak-pracujeme':originalProcessPage,'o-litecomu':originalAboutPage,'tréninky':originalTrainingPage,kariera:originalCareerPage,kontakty:originalContactsPage};
 if(context)return reviewServicePage();
 if(existing[page])return existing[page]();
 const test=tests.find(t=>t[0]===page),first=d.blocks.find(b=>b.type==='paragraph');
 let head=intro(page==='s-cim-pomahame'?'S čím pomáháme':test?test[1]:context?context[1]:page==='kontakt'?primary:page==='komunikacni-trenink'?'Komunikační trénink':d.title,d.title,first?.text||'');
 if(page==='kontakt')return head+section('',`<div class="two-column"><div><h2>Na druhé straně jsou lidé.</h2>${photo('spoluprace','Tým Litecomu při společné práci','contact-portrait')}${params.get('tema')?`<p class="form-note">Téma: ${esc(content[params.get('tema')]?.title||'Vaše situace ve firmě')}</p>`:''}<a class="text-link" href="tel:+420602578947">602 578 947</a></div>${form()}</div>`);
 if(page==='s-cim-pomahame')return head+section('',serviceCards())+consultation('Nemusíte mít všechno vyřešené, abyste mohli začít.','Probereme, co je právě teď pro vás nejdůležitější.');
 if(page==='testy')return head+section('Vlastník a fungování firmy',testCards([tests[0],tests[1],tests[5],tests[7]]))+section('Vedení lidí',testCards([tests[2],tests[4]]))+section('Obchod a finance',testCards([tests[3],tests[6]])+testAccent('testy'))+consultation('Chcete svá zjištění probrat?','Test je pomůcka k zamyšlení. Pokud se chcete podívat na konkrétní situaci ve své firmě, domluvte si konzultaci.');
 if(page==='reference')return head+section('',`<div class="filters" role="group" aria-label="Filtrovat příběhy">${[['vse','Vše'],['rizeni','Řízení a organizace'],['vedeni','Vedení lidí a komunikace'],['obchod','Obchod a ziskovost'],['rozvoj','Rozvoj a předávání']].map(([key,label])=>`<button class="filter" data-filter="${key}" aria-pressed="false">${label}</button>`).join('')}${sourceLink('videoreference','Videoreference')}</div><div class="reference-grid">${refs.map(r=>refCard(r)).join('')}</div>`)+consultation('Řešíte podobnou situaci?','Rádi se s vámi podíváme na to, co je potřeba změnit právě ve vaší firmě.');
 if(page==='tréninky')return head+section('',`<div class="training-grid"><article class="training"><h3>Komunikační tréninky</h3><p>Jasná komunikace, vedení lidí, náročné rozhovory a schopnost stát si za svými rozhodnutími.</p>${a('komunikacni-trenink','Poznat komunikační trénink','text-link')}</article><article class="training"><h3>Workshopy pro majitele a vedoucí</h3><p>Konkrétní témata z řízení firmy, organizace práce, obchodu a vedení lidí.</p><p>Aktuální termíny rádi upřesníme.</p>${a('komunikacni-trenink','Zeptat se na možnosti tréninku','text-link')}</article></div>`);
 if(page==='blog')return head+section('',`<div class="about-grid"><div class="about-copy">${sourceLink('blog','Přejít na archiv článků Litecomu')}</div>${photo('blog','Josef Orálek u flipchartu','detail-photo')}</div>`);
 let list=d.blocks.filter(b=>b!==first);
 if(test)list=list.filter(b=>b.type!=='cta');
 if(page==='komunikacni-trenink')list=list.filter(b=>!b.text?.includes('15.–18.')&&!b.text?.includes('OREA Resort'));
 if(page==='kariera')list=list.filter(b=>b.text!=='Aktuální příležitosti');
 if(page==='o-litecomu')list=list.filter(b=>!(b.type==='list'&&b.items.some(t=>t.includes('**Josef Orálek**'))));
 const firstCTA=list.findIndex(b=>b.type==='cta');
 if(firstCTA>=0&&!list.slice(0,firstCTA).some(b=>b.type==='heading'))list.splice(firstCTA,1);
 let top='';
 if(test)top=`${test[3]?`<p class="form-note">${esc(test[3])}</p>`:''}<a class="button" data-test-link href="https://www.litecom.cz/cs/${test[4]}">${esc(d.blocks.find(b=>b.type==='cta')?.text||'Začít test')} ↗</a><p class="form-note">Test se otevře na původním webu Litecomu, kde probíhá jeho vyplnění a vyhodnocení.</p>`;
 else if(context||page==='predani-firmy')top=cta(page==='predani-firmy'?'Probrat předání firmy':primary);
 else if(page==='komunikacni-trenink')top=cta('Mám zájem o komunikační trénink');
 else if(page==='kariera')top=cta('Napsat na kariera@litecom.cz');
 if(top)head=head.replace('</section>',`<div class="zadani-action">${top}</div></section>`);
 const mainImage=context?context[4]:page==='predani-firmy'?'predani':page==='vstupni-diagnostika'?'diagnostika':page==='komunikacni-trenink'?'trenink-hero':'';
 const imageAlts={rizeni:'Tým Litecomu při společném jednání',vedeni:'Rozhovor kolegů v kanceláři Litecomu',obchod:'Josef Orálek vysvětluje schéma u flipchartu',rozvoj:'Spolupráce kolegů v kanceláři Litecomu',predani:'Dva kolegové nad tabletem',diagnostika:'Josef Orálek přemýšlí u tabletu','trenink-hero':'Lektor před skupinou na akci Litecomu'};
 let body=mainImage?detailSections(list,mainImage,imageAlts[mainImage]):section('',`<div class="${test?'two-column detail-test-layout':'long-copy'}"><div class="detail-copy">${blocks({blocks:list})}</div>${test?testAccent(page):''}</div>`);
 if(page==='o-litecomu')body+=section('',teamCards(),'paper')+section('',`<div class="two-column"><div>${video('ucel')}</div><div>${video('pepa')}</div></div><div class="zadani-action">${a('kontakty','Kontakty','text-link')} ${a('kariera','Kariéra','text-link')}</div>`);
 if(page==='jak-pracujeme')body+=section('',`<div class="two-column"><div>${video('postup')}</div><div>${a('vstupni-diagnostika','Vstupní diagnostická služba','text-link')}<div class="zadani-action">${a('testy','Otestujte se','text-link')}</div></div></div>`);
 if(page==='vstupni-diagnostika')body+=section('',`<div class="about-grid"><div>${video('diagnostika')}</div><div class="about-copy">${a('test-majitele','Spustit test majitele','text-link')}<div class="zadani-action">${a('velky-test-firmy','Velký test firmy','text-link')}</div></div></div>`);
 if(context||page==='predani-firmy'){
  const cases=relatedRefs[page].map(i=>refCard(refs[i])).join(''),next=serviceNextSteps();
  body+=relatedRefs[page].length===1?section('',`<div class="two-column detail-related"><div><h2>Příběhy z praxe</h2>${next}</div><div class="reference-grid detail-single-reference">${cases}</div></div>`):section('Příběhy z praxe',`<div class="reference-grid detail-two-references">${cases}</div>`);
  body+=consultation();
 }
 if(page==='komunikacni-trenink')body+=trainingEnd();
 return head+body;
}
function testAccent(slug){
 const key=slug==='chyby-vlastniku-firem'?'testy':slug;
 if(!['testy','test-obchodnika','test-finance','komunikacni-test','test-samostatnosti','chyby-vlastniku-firem'].includes(slug))return '';
 return `<div class="zadani-test-accent${slug==='test-finance'?' zadani-test-photo':''}">${photo(key,'','contact-portrait',slug==='test-finance'?'320px':'180px')}</div>`;
}
function serviceNextSteps(){
 const selected={
  'rizeni-a-organizace-firmy':[1],
  'vedeni-lidi-a-komunikace':[4],
  'obchod-a-ziskovost':[3,6],
  'rozvoj-firmy':[], 'predani-firmy':[]
 }[page]||[];
 let body=selected.length?testCards(selected.map(i=>tests[i])):'';
 if(page==='vedeni-lidi-a-komunikace')body+=`<p>${a('komunikacni-trenink','Poznat komunikační trénink','text-link')}</p>`;
 return body?section('',body):'';
}
function trainingGallery(){
 return `<div class="training-grid">${['trenink-galerie-1','trenink-galerie-2','trenink-galerie-3','trenink-galerie-4'].map(key=>photo(key,'Praktická práce a účastníci na akci Litecomu')).join('')}</div><p class="form-note">Fotografie z akce Litecomu. Náhled – video k doplnění.</p><p>${sourceLink('komunikacni-trenink','Video a zkušenosti z tréninku na původním webu')}</p>`;
}
function trainingEnd(){return section('',`<div class="two-column" id="zajem"><div><h2>Přidejte se na další komunikační trénink.</h2><div id="training-date"></div><p>Chcete vědět, zda je trénink pro vás vhodný a jaké jsou podmínky účasti? Zanechte kontakt a probereme s vámi aktuální možnosti.</p><p><a class="text-link" href="tel:+420776779399">776 779 399</a></p><a href="mailto:komunikace@litecom.cz">komunikace@litecom.cz</a></div>${form('training')}</div>`,'paper')+section('Co vás zajímá?',[['Pro koho je trénink vhodný?','Pro podnikatele a vedoucí pracovníky, kteří chtějí zlepšovat způsob, jakým komunikují při řízení, obchodování a běžném jednání.'],['Co se na tréninku dělá?','Trénují se praktické situace z vedení lidí, komunikace a obchodování. Konkrétní průběh a podmínky vám rádi upřesníme.'],['Je pro mě vhodný, když jsem ještě žádný trénink neabsolvoval?','Ozvěte se nám. Pomůžeme vám zjistit, jaká úroveň a forma tréninku je pro vás vhodná.'],['Jak se dozvím cenu a zda jsou volná místa?','Pošlete nám kontakt nebo zavolejte a probereme s vámi aktuální podmínky.']].map(([q,answer])=>`<details class="test-review"><summary>${q}</summary><p>${answer}</p></details>`).join('')+a('komunikacni-test','Spustit komunikační test','text-link'));}
function nav(){
 const groups=[['s-cim-pomahame','S čím pomáháme',services.map(s=>[s[0],s[1]])],['jak-pracujeme','Jak pracujeme',[['jak-pracujeme','Náš přístup a průběh spolupráce'],['vstupni-diagnostika','Vstupní diagnostická služba']]],['reference','Reference'],['testy','Otestujte se',[['test-majitele','Test majitele firmy'],['test-vedouciho-pracovnika','Test řídicích schopností'],['chyby-vlastniku-firem','15 chyb vlastníků firem'],['testy','Všechny testy']]],['tréninky','Workshopy a tréninky',[['komunikacni-trenink','Komunikační trénink'],['tréninky','Workshopy a aktuální termíny']]],['o-litecomu','O Litecomu',[['o-litecomu#pepa-oralek','Pepa Orálek'],['o-litecomu#lide','Náš tým'],['kariera','Kariéra'],['kontakty','Kontakty']]],['blog','Blog']];
 const navLink=(slug,label)=>{const [route,hash]=slug.split('#');return `<a ${route===page?'aria-current="page"':''} href="${route==='blog'?'https://www.litecom.cz/cs/blog':esc(url(route))+(hash?'#'+hash:'')}">${esc(label)}</a>`;};
 document.querySelector('#navigation').innerHTML=groups.map(([slug,label,children],i)=>children?`<div class="nav-dropdown"><div class="nav-dropdown-heading">${navLink(slug,label)}<button class="submenu-toggle" type="button" aria-label="Rozbalit: ${esc(label)}" aria-expanded="false" aria-controls="submenu-${i}"><svg width="14" height="14" viewBox="0 0 16 16" aria-hidden="true"><path d="m3 6 5 5 5-5" fill="none" stroke="currentColor" stroke-width="2"/></svg></button></div><div class="nav-submenu" id="submenu-${i}" hidden>${children.map(c=>navLink(...c)).join('')}</div></div>`:navLink(slug,label)).join('');
}
// Existing pages retain their original section structure, columns and components; photo sources follow map 04.
function approvedIntro(slug,label){const d=content[slug];return intro(label,d.title,d.blocks.find(b=>b.type==='paragraph')?.text||'');}
function originalProcessPage(){
 const d=content['jak-pracujeme'];
 const stepHeadings=d.blocks.filter(b=>b.type==='paragraph'&&/^\*\*0[1-4]/.test(b.text));
 const steps=`<div class="steps">${stepHeadings.map((b,i)=>{const m=b.text.match(/^\*\*(.*?)\*\*\s*(.*)$/s);return `<div class="step"><span>0${i+1}</span><div><h3>${esc(m[1].replace(/^0\d · /,''))}</h3><p>${esc(m[2])}</p></div></div>`;}).join('')}</div>`;
 return `${approvedIntro('jak-pracujeme','Jak pracujeme')}<section class="wrap section process-layout" style="padding-top:20px"><div><h2>Čtyři kroky spolupráce.</h2>${video('postup')}</div>${steps}</section><section class="paper section"><div class="wrap two-column"><div><h2>Co je na našem přístupu důležité?</h2>${photo('jak-pracujeme','Josef Orálek vysvětluje souvislosti u flipchartu','contact-portrait')}</div><div><p class="lead">Nechceme, aby vaše firma byla závislá na poradci. Chceme, abyste získali schopnosti a jistotu, s nimiž dokážete vlastní podnikání dlouhodobě řídit.</p><p>${a('vstupni-diagnostika','Vstupní diagnostická služba','text-link')}</p><p>${a('testy','Otestujte se','text-link')}</p><p>${a('predani-firmy','Předávání rodinné firmy','text-link')}</p><h3>Pojďme začít vaší situací.</h3>${a('kontakt',primary)}</div></div></section>`;
}
function originalAboutPage(){
 const story=content['o-litecomu'].blocks.find(b=>b.type==='paragraph'&&b.text.startsWith('Když měl Pepa'))?.text||'';
 return `${approvedIntro('o-litecomu','O Litecomu')}<div class="wrap">${photo('tym','Společný portrét týmu Litecomu')}</div><section class="wrap section about-grid" id="pepa-oralek"><div class="about-copy"><h2>Pomoc, kterou jsem sám potřeboval.</h2><p class="lead">${esc(story)}</p>${a('kontakt',primary,'text-link')}</div><div>${video('pepa')}</div></section><section class="paper section" id="lide"><div class="wrap"><div class="section-heading"><h2>Jsme lidé, se kterými budete mluvit.</h2></div><p class="lead">Za každou spoluprací je osobní kontakt. Poznejte tým, který pomáhá zajistit konzultace, tréninky i zázemí Litecomu.</p>${teamCards()}<p>${a('kontakty','Kontakty','text-link')} ${a('kariera','Kariéra','text-link')}</p></div></section><section class="wrap section two-column"><div><h2>Proč Litecom existuje.</h2><ol><li>Pomoci podnikatelům využít jejich potenciál.</li><li>Ujasnit si cíle, kterých chtějí dosáhnout.</li><li>Podpořit je při skutečné práci na jejich dosažení.</li></ol></div><div>${video('ucel')}</div></section>`;
}
function originalTrainingPage(){
 return `${approvedIntro('tréninky','Workshopy a tréninky')}<section class="wrap section" style="padding-top:20px"><div class="training-grid"><article class="training"><h3>Komunikační tréninky</h3><p>Jasná komunikace, vedení lidí, náročné rozhovory a schopnost stát si za svými rozhodnutími.</p>${a('komunikacni-trenink','Poznat komunikační trénink','text-link')}</article><article class="training"><h3>Workshopy pro majitele a vedoucí</h3><p>Konkrétní témata z řízení firmy, organizace práce, obchodu a vedení lidí.</p>${a('workshop','Zjistit aktuální termíny','text-link')}</article></div>${photo('treninky','Lektor a účastníci na akci Litecomu')}<div class="two-column"><h2>Jak probíhají naše tréninky?</h2><div><p class="lead">Na příkladech a praktických cvičeních se učíte dovednosti, které můžete následně využít ve své firmě.</p>${a('komunikacni-trenink','Zeptat se na možnosti tréninku')}</div></div></section>`;
}
function originalCareerPage(){
 return `${approvedIntro('kariera','Kariéra')}<section class="wrap section two-column" style="padding-top:20px"><div>${photo('kariera','Skupinový snímek týmu Litecomu','')}</div><div><h2>Zaujalo vás to?</h2><p class="lead">Pošlete nám krátké představení a životopis.</p><a class="button" href="mailto:kariera@litecom.cz">Napsat na kariera@litecom.cz <span aria-hidden="true">↗</span></a></div></section>`;
}
function originalContactsPage(){
 return `${approvedIntro('kontakty','Kontakty')}<section class="wrap section" style="padding-top:20px"><div class="business-contacts"><article class="business-contact"><h2>Michaela Orálková</h2><p>Konzultace a první kontakt</p><a class="text-link" href="tel:+420602578947">602 578 947 <span>↗</span></a><a class="business-email" href="mailto:obchod@litecom.cz">obchod@litecom.cz</a></article><article class="business-contact"><h2>Christos Busios</h2><p>Komunikační tréninky a obchod</p><a class="text-link" href="tel:+420776779399">776 779 399 <span>↗</span></a><a class="business-email" href="mailto:komunikace@litecom.cz">komunikace@litecom.cz</a></article><article class="business-contact"><h2>Josef Orálek</h2><p>Zakladatel a konzultant</p><a class="text-link" href="tel:+420602555088">602 555 088 <span>↗</span></a><a class="business-email" href="mailto:josef.oralek@litecom.cz">josef.oralek@litecom.cz</a></article></div>${photo('kontakty','Telefonování v kanceláři Litecomu')}<div class="company-contact"><h2>Litecom s.r.o.</h2><p>Kopaniny 47<br>664 41 Popůvky u Brna</p><p>IČO 28533909<br>DIČ CZ28533909</p></div><div class="company-contact"><h2>Další kontakty / tým</h2><p>Finance a fakturace: <a href="mailto:finance@litecom.cz">finance@litecom.cz</a><br>Marketing a PR: <a href="mailto:marketing@litecom.cz">marketing@litecom.cz</a></p><p>Kariéra: <a href="mailto:kariera@litecom.cz">kariera@litecom.cz</a></p></div><p>${a('kontakt',primary)}</p></section>`;
}
// Explicitly authorised changes from Web litecom-pripominky-k-v01.docx.
function reviewServiceCards(problem=false,exclude=''){
 return `<div class="topics zadani-topics review-photo-topics${exclude?' review-related-topics':''}">${services.filter(s=>s[0]!==exclude).map(s=>{
  const i=services.indexOf(s);return `<a class="topic" href="${esc(url(s[0]))}">${photo(s[4],['Tým Litecomu při jednání','Rozhovor kolegů v kanceláři','Josef Orálek u flipchartu','Pracovní spolupráce kolegů'][i],'topic-image')}<div class="topic-copy"><h3>${esc(s[problem?2:1])}</h3><p>${esc(problem?s[3]:serviceDescriptions[i])}</p>${problem?'':`<span class="text-link">${['Zlepšit řízení firmy','Zlepšit vedení lidí','Zlepšit obchod a ziskovost','Naplánovat další kroky'][i]}</span>`}</div></a>`;
 }).join('')}</div>`;
}
function reviewServicePage(){
 const d=content[page],groups=[];
 for(const b of d.blocks){if(b.type==='heading')groups.push([b]);else if(groups.length)groups.at(-1).push(b);}
 const [situations,method]=groups,r=refs[relatedRefs[page][0]];
 const story=d.blocks.find(b=>b.type==='paragraph'&&b.text.startsWith(r[1]))?.text||'';
 const testIds={'rizeni-a-organizace-firmy':[1],'vedeni-lidi-a-komunikace':[4],'obchod-a-ziskovost':[3,6],'rozvoj-firmy':[]}[page];
 const testsHtml=testIds.map(i=>`<article class="test-card"><p>${esc(tests[i][2])}</p>${a(tests[i][0],tests[i][1])}</article>`).join('');
 const next=page==='vedeni-lidi-a-komunikace'?`<p>${a('komunikacni-trenink','Poznat komunikační trénink','text-link')}</p>`:'';
 const handover=page==='rozvoj-firmy'?section('',`<div class="two-column"><h2>Uvažujete o předání firmy?</h2><div class="detail-copy">${blocks({blocks:groups.find(g=>g[0].text==='Uvažujete o předání firmy?').slice(1).filter(b=>b.text!==primary)})}</div></div>`,'paper'):'';
 return intro(context[1],d.title,d.blocks.find(b=>b.type==='paragraph').text).replace('class="wrap page-intro"','class="wrap page-intro review-service-intro"')+
 `<section class="section review-service-first"><div class="wrap"><div class="about-grid"><div class="about-copy">${blocks({blocks:situations})}</div>${photo(context[4],['Tým Litecomu při jednání','Rozhovor kolegů v kanceláři','Josef Orálek u flipchartu','Pracovní spolupráce kolegů'][services.indexOf(context)],'detail-photo')}</div><div class="center-action">${a('kontakt',primary,'button',page)}</div></div></section>`+
 `<section class="section paper detail-section"><div class="wrap two-column"><h2>${esc(method[0].text)}</h2><div class="detail-copy">${blocks({blocks:method.slice(1)})}</div></div></section>`+
 `<section class="section review-service-case"><div class="wrap"><div class="section-heading"><h2>Jak může změna vypadat v praxi.</h2></div><p class="lead case-summary">${esc(story)}</p><div class="about-grid"><img class="case-study-photo" src="${esc(r[5])}" alt="${r[0]==='TANKER'?'Vozidlo TANKER z reference Pavla Pintera':`Fotografie z reference ${esc(r[1])}`}" loading="lazy"><div class="case-actions">${sourceLink('case-study/'+r[3],'Přečíst příběh')}<div class="case-tests">${testsHtml}</div>${next}</div></div></div></section>`+
 handover+consultation()+section('Co potřebujete ve své firmě změnit?',reviewServiceCards(false,page));
}

nav();
main.innerHTML=page==='uvod'?home():page==='workshop'?workshopPage():page==='pribeh'?storyPage():detail();
document.querySelector('.header-actions .nav-contact').href=url('kontakt',context?.[0]||(['predani-firmy','vstupni-diagnostika'].includes(page)?page:undefined));
document.querySelectorAll('a[href^="?"]').forEach(el=>{const target=new URL(el.href);for(const [k,v]of params)if(/^utm_(source|medium|campaign|content|term)$/.test(k))target.searchParams.set(k,v);el.href=target.search+target.hash;});
if(!document.querySelector('h1')){const h=main.querySelector('h2');if(h)h.outerHTML=`<h1>${h.innerHTML}</h1>`;}
document.title=`Litecom — ${page==='uvod'?'Ať vaše firma funguje.':content[page]?.title||'Příběhy a tréninky'}`;
document.querySelector('meta[name=description]').content=page==='uvod'?'Pomáháme majitelům firem zlepšit řízení firmy, vedení lidí i obchod. Domluvte si úvodní konzultaci.':content[page]?.blocks.find(b=>b.type==='paragraph')?.text.replace(/\*\*/g,'').slice(0,200)||'Litecom — pro vaše úspěšné podnikání.';
const debug=window.litecomDebugEvents=[];
function track(event,extra={}) {debug.push({event,page,...extra});}
track('page_view');
const toggle=document.querySelector('.menu-toggle'),navigation=document.querySelector('nav');
toggle.addEventListener('click',()=>{const open=toggle.getAttribute('aria-expanded')!=='true';toggle.setAttribute('aria-expanded',String(open));navigation.classList.toggle('open',open);if(open)openCurrentSubmenu();});
function openCurrentSubmenu(){
 const current=[...document.querySelectorAll('.nav-dropdown')].find(d=>d.querySelector('a[aria-current="page"]'));
 if(!current)return;const b=current.querySelector('.submenu-toggle');b.setAttribute('aria-expanded','true');document.getElementById(b.getAttribute('aria-controls')).hidden=false;current.classList.add('is-open');
}
function closeMenus(){document.querySelectorAll('.nav-dropdown .submenu-toggle').forEach(b=>{b.setAttribute('aria-expanded','false');document.getElementById(b.getAttribute('aria-controls')).hidden=true;b.closest('.nav-dropdown').classList.remove('is-open');});}
document.querySelectorAll('.nav-dropdown .submenu-toggle').forEach(b=>b.addEventListener('click',()=>{const open=b.getAttribute('aria-expanded')!=='true';closeMenus();b.setAttribute('aria-expanded',String(open));document.getElementById(b.getAttribute('aria-controls')).hidden=!open;b.closest('.nav-dropdown').classList.toggle('is-open',open);}));
document.addEventListener('click',e=>{if(!e.target.closest('.nav-dropdown,.menu-toggle'))closeMenus();});
document.addEventListener('keydown',e=>{if(e.key==='Escape'){const active=document.querySelector('.nav-dropdown .submenu-toggle[aria-expanded=true]');closeMenus();if(active)active.focus();else{navigation.classList.remove('open');toggle.setAttribute('aria-expanded','false');toggle.focus();}}});
document.querySelectorAll('a[href^="tel:"]').forEach(el=>el.addEventListener('click',()=>track('phone_click')));
document.querySelectorAll('[data-test-link]').forEach(el=>el.addEventListener('click',()=>track('test_external_open',{test:page})));
document.querySelectorAll('.contact-form').forEach(f=>{
 let started=false,busy=false;
 f.addEventListener('input',()=>{if(!started){track('form_start',{kind:f.dataset.kind});started=true;}f.elements.email.setCustomValidity('');f.elements.phone.setCustomValidity('');f.querySelector('.form-status').textContent='';});
 f.addEventListener('submit',e=>{e.preventDefault();if(busy)return;
 const email=f.elements.email,phone=f.elements.phone;
 email.setCustomValidity('');phone.setCustomValidity('');
 if(!email.value.trim()&&!phone.value.trim())email.setCustomValidity('Vyplňte prosím e-mail nebo telefon.');
 if(phone.value.trim()&&(!/^\+?[\d\s()\-]{9,24}$/.test(phone.value.trim())||!/^\d{9,15}$/.test(phone.value.replace(/\D/g,''))))phone.setCustomValidity('Zadejte platné telefonní číslo.');
 if(!f.elements.name.value.trim())f.elements.name.setCustomValidity('Vyplňte prosím jméno a příjmení.');else f.elements.name.setCustomValidity('');
 if(!f.reportValidity())return;
 busy=true;f.querySelector('button').disabled=true;
 track('preview_form_validated',{kind:f.dataset.kind,topic:content[params.get('tema')]?params.get('tema'):context?.[0]||(['predani-firmy','vstupni-diagnostika'].includes(page)?page:'neutral')});
 f.querySelector('.form-status').textContent='Test proběhl v pořádku. Zpráva nebyla odeslána ani uložena. Pro skutečný kontakt nám prosím zavolejte.';
 setTimeout(()=>{busy=false;f.querySelector('button').disabled=false;},800);
 });
});
document.querySelector('.newsletter-form').addEventListener('submit',e=>{e.preventDefault();track('preview_newsletter_validated');document.querySelector('.newsletter-status').textContent='Testovací režim: přihlášení nebylo odesláno ani uloženo.';});
function filterRefs(key){const allowed=['vse','rizeni','vedeni','obchod','rozvoj'];if(!allowed.includes(key))key='vse';document.querySelectorAll('[data-category]').forEach(c=>c.hidden=key!=='vse'&&c.dataset.category!==key&&!(key==='rozvoj'&&c.dataset.category==='predani'));document.querySelectorAll('[data-filter]').forEach(b=>{b.setAttribute('aria-pressed',String(b.dataset.filter===key));b.classList.toggle('active',b.dataset.filter===key);});}
document.querySelectorAll('[data-filter]').forEach(b=>b.addEventListener('click',()=>{filterRefs(b.dataset.filter);const u=new URL(location);u.searchParams.set('oblast',b.dataset.filter);history.pushState(null,'',u);}));
if(page==='reference'){filterRefs(params.get('oblast')||'vse');addEventListener('popstate',()=>filterRefs(new URLSearchParams(location.search).get('oblast')||'vse'));}
const trainingEvent={confirmed:false,dateLabel:'15.–18. března 2027',ends:'2027-03-19',place:'OREA Resort Santon, Brno'};
if(document.querySelector('#training-date'))document.querySelector('#training-date').innerHTML=trainingEvent.confirmed&&new Date()<new Date(trainingEvent.ends)?`<p><strong>${trainingEvent.dateLabel}</strong><br>${trainingEvent.place}</p>`:'<p>Termín a podmínky účasti vám rádi upřesníme.</p>';
document.querySelectorAll('[data-video]').forEach(button=>button.addEventListener('click',()=>{const v=videoConfig[button.dataset.video],dialog=document.querySelector('#video-dialog'),player=dialog.querySelector('video');document.querySelector('#video-title').textContent=v.title;document.querySelector('#video-error').textContent='';player.poster=`assets/video_postery/${v.poster}.jpg`;player.src=v.src;player.innerHTML=`<track kind="captions" srclang="cs" label="České titulky" src="assets/titulky/${v.poster}.vtt" default>`;dialog.showModal();player.onerror=()=>{document.querySelector('#video-error').textContent='Video se nepodařilo načíst. Zkuste to prosím později.';};dialog.onclose=()=>{player.pause();player.removeAttribute('src');player.load();button.focus();};}));
document.querySelector('.close-dialog').addEventListener('click',()=>document.querySelector('#video-dialog').close());
if(location.hash)requestAnimationFrame(()=>document.getElementById(location.hash.slice(1))?.scrollIntoView());

// Reuse the original collapsed menu only when the seven approved labels and CTA do not fit.
const header=document.querySelector('.header');
function fitApprovedMenu(){
 header.classList.remove('zadani-menu-collapsed');
 if(matchMedia('(min-width:1351px)').matches&&header.scrollWidth>header.clientWidth+1)header.classList.add('zadani-menu-collapsed');
}
fitApprovedMenu();
addEventListener('resize',()=>requestAnimationFrame(fitApprovedMenu));
document.fonts.ready.then(fitApprovedMenu);
document.querySelectorAll('.nav-dropdown').forEach(dropdown=>{
 if(dropdown.querySelector('.nav-submenu a[aria-current=page]'))dropdown.querySelector('.nav-dropdown-heading').classList.add('current-section');
 dropdown.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse'&&matchMedia('(min-width:1351px)').matches&&!header.classList.contains('zadani-menu-collapsed')){const b=dropdown.querySelector('.submenu-toggle');if(b.getAttribute('aria-expanded')!=='true')b.click();}});
 dropdown.addEventListener('pointerleave',e=>{if(e.pointerType==='mouse'&&!dropdown.contains(document.activeElement)&&matchMedia('(min-width:1351px)').matches&&!header.classList.contains('zadani-menu-collapsed'))closeMenus();});
});

// Review v01: action hierarchy, sticky navigation, return to top and section headings.
document.querySelectorAll('.button,.text-link,.nav-contact,.newsletter-form button,.header-phone,.footer-top>a:last-child').forEach(action=>{
 action.querySelectorAll('span').forEach(span=>{if(span.textContent.trim()==='↗')span.remove();});
 const walker=document.createTreeWalker(action,NodeFilter.SHOW_TEXT);let node;
 while(node=walker.nextNode())node.textContent=node.textContent.replace(/↗/g,'');
 if(action.matches('a')&&new URL(action.href,location.href).searchParams.get('stranka')==='kontakt')action.classList.add('primary-cta');
});
document.querySelectorAll('.contact-form button[type="submit"]').forEach(b=>b.classList.add('primary-cta'));
const updateHeaderHeight=()=>document.documentElement.style.setProperty('--review-header-height',`${header.getBoundingClientRect().height}px`);
new ResizeObserver(updateHeaderHeight).observe(header);updateHeaderHeight();
document.body.id='top';
const backTop=document.createElement('button');backTop.type='button';backTop.className='back-to-top';backTop.textContent='Nahoru';backTop.setAttribute('aria-label','Zpět na začátek stránky');backTop.hidden=true;document.body.append(backTop);
const updateBackTop=()=>backTop.hidden=scrollY<600;addEventListener('scroll',updateBackTop,{passive:true});updateBackTop();
backTop.addEventListener('click',()=>{window.scrollTo({top:0,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});document.querySelector('.brand').focus({preventScroll:true});});
if(page==='uvod'&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
 const headings=[...main.querySelectorAll('h2')];
 const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('is-revealed');observer.unobserve(entry.target);}}),{threshold:.12});
 headings.forEach(h=>{h.classList.add('reveal-heading');observer.observe(h);});
}
