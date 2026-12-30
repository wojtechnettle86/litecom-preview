# Litecom — technické předání testovací verze

Pracovní větev: `zadani-2026-12-28-puvodni-vzhled`, založená přímo na původním GitHub commitu `1473ca53d682a7fa132f4f3953397dae915134b7`. Předchozí pokus o změnu grafiky není základem této verze.

## Pro prezentaci

Otevřete http://127.0.0.1:4186/review/index.html při spuštěném serveru. Homepage A: `/?stranka=uvod&hero=a`, B: `/?stranka=uvod&hero=b`. Přehled obsahuje všechny routy, média, otevřené body a 58 snímků na 1440/390 px. Postup prezentace je v PREZENTACE.md, vyplněná kontrola v KONTROLA_PREDANI.md a stav závislostí v AUDIT_ZADANI.md.

Samostatné spuštění: `SPUSTIT-NAHLED.cmd` nebo `node tools/server.cjs`. Je potřeba Node.js. Pro běžný náhled se neinstalují závislosti a není potřeba Python. ZIP vedle repozitáře obsahuje statický web, webová média, snímky, dokumentaci a místní server; neobsahuje objemné originály, přístupové údaje ani node_modules. Místní URL je dostupná jen na daném počítači.

## Zachovaný vzhled a dodané změny

`style.css`, `hero.css` a `navigation.css` jsou bajtově stejné jako v původním GitHub commitu. Vedle toho se ověřuje i shoda vypočtené typografie, tlačítek, testových karet a newsletteru a původní struktura sloupců stávajících stránek. Fotografie byly v původních kontejnerech nahrazené předepsanými originály z mapy 04. Nové stránky využívají původní komponenty.

`zadani.css` doplňuje jen čtyři problémové karty a jejich responzivitu, kompaktní čísla pod hero, malé video a drobný akcent testů, čitelnost video poznámky, zalamování delšího CTA a původní rozbalovací menu při nedostatku místa. Neobsahuje novou barevnost, typografii ani celkový redesign.

Zapojené jsou schválené routy a copy, osm testových vstupů s původními dotazníky, skutečné reference, kontextové odkazy, oddělené formuláře a čtyři hlavní videonahrávky. Homepage má devět bloků a tři videa. Zdroje fotografií s ID a stavem jsou v `review/photo-sources.json`; původní a webové velikosti/délky videí v `review/video-sources.json`. Galerie tréninku obsahuje čtyři přesné soubory podle zadání.

## Ověření

`npm.cmd test` používá místní Playwright a oddělený server na portu 4187. Sada obsahuje 20 scénářů včetně geometrie HP karet a návaznosti videí: původní CSS a computed styles; všech 28 rout na 360/390/768/1280/1440 px; devět bloků a A/B; struktura původních podstránek; navigace a klávesnice; kontaktní alternativy a dvojklik; téma/UTM a historie; reference a osm testových cílů; oddělený trénink/newsletter; ID fotografií a průhlednost; metadata/přehrávání/přetáčení/titulky všech čtyř videí; chybový stav; byte ranges; interní odkazy/kotvy; pomalejší mobilní připojení.

Sada neodesílá produkční formuláře a netvrdí, že ověřila doručení e-mailů nebo obchodních leadů. Srovnávací test používá původní Nunito z lokálních souborů pro obě verze. Finální snímky vytváří `tools/capture-live.cjs` proti skutečnému náhledu s načteným původním písmem.

Výsledek posledního dokončeného běhu je uvedený v `review/OVERENI.md`.

## Sestavení a zdroje

- `tools/build_content.py`: schválený text 02 → content.js; fotografie podle původního manifestu → responzivní WebP, zachování alfa kanálu, kopie posterů a titulků. Originály čte ze sousední `!!foceni-10-2026` a `Predani_vyvojari_2026-12-28/fotky_web`. Obsah je dodaný lokálně, Google účet není potřeba.
- `tools/prepare-videos.py`: celé dodané master nahrávky → H.264/AAC 1280 px, původní zvuk, faststart. K převodu je místní `@ffmpeg-installer/win32-x64`. Videa se nekrátí a nic se do nich nepřidává.
- `tools/apply-handover.py`: z podkladů `handover-shared.js`, `handover-templates.js`, `handover-existing-pages.js`, `handover-runtime.js` a původního Git commitu sestaví app.js/index.html/zadani.css. Generované soubory neupravovat ručně. Skript kontroluje shodu původních tří CSS.
- `tools/build-review.py`: prezentační přehled a pracovní mapa migrace podle 05.
- `tools/package-preview.py`: přenosný prezentační ZIP vedle repozitáře.

## Otevřené před produkcí

Potvrdit hero A/B, mediální práva, tým/kontakty/statistiky/reference, podmínky konzultace a diagnostiky, tréninkový termín a nabídku, právní informace, endpointy a příjemce, doručení výsledků a přehledu 15 chyb. Titulky jsou rozdělené do nejvýše dvou řádků po 42 znacích; časování čtyř hlavních videí je podložené nezávislým lokálním přepisem. Finální lidský poslech a schválení zůstávají otevřené. Záznam tréninku není dodaný; zatím je povolený označený náhled ze skutečných fotografií s odkazem na původní web.

Termín je z jediného konfiguračního místa v handover-runtime.js jako nepotvrzený. Nevytváří se rezervace neexistujícího workshopu. Formuláře i newsletter jsou výslovně testovací; debug pouze v paměti bez kontaktů, odpovědí a skóre. Události reálného přijetí leadu a dokončení externích testů se nepředstírají.

Samostatný náhled je zveřejněný na https://wojtechnettle86.github.io/litecom-preview/zadani-2026-12-28/ . Produkční web, kampaně, měření ani přesměrování se neměnily.


Aktualizace HP: sjednocená výška a zarovnání referencí, nadpisy a texty problémových karet od horního okraje, původní komponenty pro video a text. Původní tři CSS zůstávají shodné; samotná shoda CSS není důkazem shodného rozložení. Odkazy formulářů a patičky vedou na https://www.litecom.cz/cs/ochrana-osobnich-udaju-gdpr . Přehled technické kontroly titulků: review/caption-check.json.


Oprava vizuální shody HP: původní Nunito je přiložené lokálně (assets/fonts, včetně licence), aby výpadek Google Fonts neměnil zalomení a výšky sekcí. Původní tři CSS zůstávají zachované. Obnovené původní wrap/about-grid, tests-intro a výrazné tlačítko pod referencemi; statické reference používají původní krémovou plochu bez přidaných bílých boxů. Srovnávací test používá skutečné stejné písmo pro obě verze a ověřuje také geometrii původní sekce postupu. Změny počtu a pořadí bloků, tři statické reference a videa jsou předepsané v 00/01/04 a zůstávají zachované.


Podstránky a fotografie: doplněné motivy mapy 04 pro Jak pracujeme (074), Blog (072), prodejní test (099), finanční test (075) a obecnou šablonu workshopu (033/064/071). Hlavní služby, diagnostika a komunikační trénink mají předepsaný hlavní snímek vedle souvisejícího copy v původním about-grid; další obsah členěný podle schválených nadpisů do původních two-column sekcí. Testové fotografie jsou pod vstupním CTA a nezdržují začátek testu. Žádné nové termíny workshopu ani vymyšlené klientské fotografie.


## Schválené připomínky k v01

Následné připomínky z dokumentu Web litecom-pripominky-k-v01.docx uživatel výslovně schválil k zapracování a zveřejnění na stejném testovacím odkazu. V dotčených částech nahrazují starší podobu návrhu: velká písmena a odstranění šipek v tlačítkách, hierarchie CTA s okrajem, sticky hlavička, podmenu aktuální oblasti, návrat nahoru, animace hlavních HP nadpisů, obrázkové karty, větší videa a konzultační blok na modrém fotografickém podkladu. Čtyři hlavní služby používají novou zadanou skladbu s jednou případovou sekcí a třemi ostatními oblastmi před newsletterem.

Přesný kontrolní seznam všech bodů: review/PRIPOMINKY_V01.md. Oba dříve chybějící obrazové podklady referencí jsou převzaté z konkrétních původních případových studií Litecomu; Pavel Pinter je doložen obrazem vozidla TANKER, nikoli odhadnutým portrétem. Zdrojový manifest: review/reference-photo-sources.json. Produkční formuláře a původní klientská schválení zůstávají oddělené od této revize vzhledu.
