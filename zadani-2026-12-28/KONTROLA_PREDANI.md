# Kontrola předání testovací verze

Vyplnění podle oddílů A–E původního `06_kontrola_pred_predanim.md`. Zatržení znamená ověřenou funkci preview, nikoli schválení ostrého provozu.

## A. Struktura a obsah

- [x] Sedm položek menu ve schváleném pořadí, Kontakty pod O Litecomu, telefon a konzultační CTA mimo menu.
- [x] Devět bloků homepage, kompaktní čísla pod hero, čtyři problémy, tři statické reference; automatický popup a slider vypnuté.
- [x] Hero A/B na samostatných adresách, stejný text a layout, mění se fotografie.
- [x] Samostatné query routy, přímé načtení, historie, kotvy, tematické služby, předání firmy, diagnostika a šest specializovaných LP.
- [x] Šest skutečných referencí, tematické filtry a vstup na videoreference; původní AUTOGARD zachovaný. Karty odkazují na správné původní studie.
- [x] Katalog všech osmi testů, samostatné vstupy, na homepage pouze schválené tři; blog vede na původní archiv.
- [x] Bez interních značek copy H1/H2/CTA/ID a bez dvou neověřených týmových placeholderů.

## B. Obraz a video

- [x] Původní style.css, hero.css a navigation.css mají stejná data jako výchozí GitHub commit. Ověřená také původní typografie, komponenty a struktura již existujících stránek.
- [x] Povinné dostupné fotografie z mapy 04 zapojené podle ID; zdrojová velikost odpovídá manifestu. Hero 079/097, kontakt 090, LP 089/083/073/088/091, diagnostika 077, testy 103/109/110, tréninky 039, trénink 014 a galerie 013/026/033/069, tým 158, kariéra 154, kontakty 087.
- [x] PNG deriváty zachovávají průhlednost. Fotografie jsou responzivní WebP, rozměry jsou uvedené, obsahové snímky mají alt text; dekorativní akcenty prázdný alt.
- [x] Tři homepage videa a účely Litecomu jsou přehratelné, celé a s původním zvukem. Postery, titul, skutečná délka, ovládání, české VTT, přetáčení, chybový stav a návrat fokusu jsou ověřené.
- [x] Videa se nestahují ani nepřehrávají před interakcí. Webové verze mají 5,4–21,3 MB, zdrojové master soubory nejsou součástí webu.
- [x] Trénink používá skutečné fotografie, jasně označený náhled videa a odkaz na původní stránku. Bez nefunkčního tlačítka. Historické pozvánky se starými daty se nepoužívají.
- [x] Úvodní služba je oddělená od první konzultace. Fotografie flipchartu není vydávaná za finanční výsledky klienta.
- [x] Zobrazení kontrolované na 1440/1280/768/390/360 px a mobil při zpomaleném připojení. Snímky pro ruční posouzení jsou v `review/screenshots`.
- [ ] Před produkcí: klient potvrdí aktuální osoby, práva k médiím a referencím; ručně se ověří jazyková správnost automatických titulků proti zvuku. Schválený záznam tréninku dosud není dodaný.

## C. Formuláře a testy

- [x] Konzultace vyžaduje jméno a e-mail nebo telefon. Ověřené jednotlivé kontaktní alternativy, prázdná i neplatná pole a dvojklik.
- [x] Přenos tématu služby a UTM do konzultační cesty, správné testovací potvrzení; nevytváří se skutečný lead.
- [x] Všechna formulářová data zůstávají v prohlížeči a neukládají se. Testy nepoužívají skutečné údaje návštěvníků ani neodesílají proti produkci.
- [x] Trénink má vlastní formulář, pole Firma, vlastní kontakt a FAQ. Zájem není potvrzená rezervace. Nepotvrzený termín se neoznamuje jako dostupné místo.
- [x] Osm testů a lead magnet vedou na skutečné původní funkce; žádná náhradní logika nebo vymyšlené skóre. Podmínka kontaktu je uvedená tam, kde ji schválené copy deklaruje; lokální stránka jasně popisuje přechod na původní web.
- [x] Newsletter je samostatný, označený jako testovací, nic se neodesílá a nevzniká automatický marketingový souhlas.
- [ ] Před produkcí: potvrdit endpointy, příjemce, souhlasy a právní informace; ověřit skutečné doručení testových výstupů a přehledu 15 chyb v odsouhlaseném režimu. Při této práci nebyl odeslán produkční formulář.

## D. Technika a předání

- [x] Debug události odlišují zobrazení stránky, začátek formuláře, testovací validaci konzultace/tréninku, newsletter, kliknutí na telefon a odchod na původní test. Neobsahují osobní kontakty, odpovědi nebo skóre.
- [x] Nevytváří se událost skutečného přijetí leadu, dokončení externího testu, doručení dokumentu ani uskutečněného hovoru bez příslušného důkazu. Produkční tracker není aktivní.
- [x] Relevantní title/description a jedno H1 na každé routě, ovládaní menu a videa z klávesnice, responzivní kontrola a prokliky bez lokálních 404.
- [x] Připravená mapa budoucích produkčních cest `review/mapa-migrace.csv` podle dodaného souboru 05. Přesměrování nejsou nasazená; staré testy, reference, blog i kampaň zůstaly beze změny.
- [x] Lokální preview, A/B odkazy, přehled všech stránek, desktopové a mobilní snímky, průvodce prezentací a tento vyplněný seznam.
- [x] Samostatný veřejný náhled na GitHub Pages v podadresáři zadani-2026-12-28; také přenosný balíček s místním serverem.

## E. Klientská rozhodnutí

Otevřené body z původního zadání zůstávají otevřené: hero A/B, vizuály/práva/tým, obchodní podmínky konzultace a diagnostiky, statistiky a reference, termín a nabídka tréninku, právní informace a režim údajů, endpointy/doručení, hosting a produkční aktivace. Podrobně jsou vypsané v `PREZENTACE.md`.


Aktualizace HP: sjednocená výška a zarovnání referencí, nadpisy a texty problémových karet od horního okraje, původní komponenty pro video a text. Původní tři CSS zůstávají shodné; samotná shoda CSS není důkazem shodného rozložení. Odkazy formulářů a patičky vedou na https://www.litecom.cz/cs/ochrana-osobnich-udaju-gdpr . Přehled technické kontroly titulků: review/caption-check.json.


Oprava vizuální shody HP: původní Nunito je přiložené lokálně (assets/fonts, včetně licence), aby výpadek Google Fonts neměnil zalomení a výšky sekcí. Původní tři CSS zůstávají zachované. Obnovené původní wrap/about-grid, tests-intro a výrazné tlačítko pod referencemi; statické reference používají původní krémovou plochu bez přidaných bílých boxů. Srovnávací test používá skutečné stejné písmo pro obě verze a ověřuje také geometrii původní sekce postupu. Změny počtu a pořadí bloků, tři statické reference a videa jsou předepsané v 00/01/04 a zůstávají zachované.


Podstránky a fotografie: doplněné motivy mapy 04 pro Jak pracujeme (074), Blog (072), prodejní test (099), finanční test (075) a obecnou šablonu workshopu (033/064/071). Hlavní služby, diagnostika a komunikační trénink mají předepsaný hlavní snímek vedle souvisejícího copy v původním about-grid; další obsah členěný podle schválených nadpisů do původních two-column sekcí. Testové fotografie jsou pod vstupním CTA a nezdržují začátek testu. Žádné nové termíny workshopu ani vymyšlené klientské fotografie.


## Schválené připomínky k v01

Následné připomínky z dokumentu Web litecom-pripominky-k-v01.docx uživatel výslovně schválil k zapracování a zveřejnění na stejném testovacím odkazu. V dotčených částech nahrazují starší podobu návrhu: velká písmena a odstranění šipek v tlačítkách, hierarchie CTA s okrajem, sticky hlavička, podmenu aktuální oblasti, návrat nahoru, animace hlavních HP nadpisů, obrázkové karty, větší videa a konzultační blok na modrém fotografickém podkladu. Čtyři hlavní služby používají novou zadanou skladbu s jednou případovou sekcí a třemi ostatními oblastmi před newsletterem.

Přesný kontrolní seznam všech bodů: review/PRIPOMINKY_V01.md. Oba dříve chybějící obrazové podklady referencí jsou převzaté z konkrétních původních případových studií Litecomu; Pavel Pinter je doložen obrazem vozidla TANKER, nikoli odhadnutým portrétem. Zdrojový manifest: review/reference-photo-sources.json. Produkční formuláře a původní klientská schválení zůstávají oddělené od této revize vzhledu.
