# Výsledek ověření

Poslední kompletní běh `npm.cmd test`: **24 scénářů prošlo, 0 selhalo, 0 přeskočeno** (2,7 minuty). Ověřeno po opravě skladby HP a titulků. Nové geometrické kontroly porovnávají zarovnání nadpisů, obrazových ploch, CTA a spodních okrajů karet na 1440/1280/768/390 px. Obnoveno všech 58 snímků s načteným původním písmem.

- 28 rout na 1440/1280/768/390/360 px: jedno H1, žádné interní značky copy, všechny vložené obrázky dekódovatelné a bez vodorovného přetékání.
- Původní tři CSS bajtově shodné s GitHub základem. Vypočtená typografie, tlačítka, testové karty a newsletter odpovídají původní verzi na desktopu i mobilu. Stávající podstránky mají zachované původní sloupce a komponenty; zdroje fotografií odpovídají mapě zadání.
- Navigace v sedmi položkách, mobil, klávesnice, historie, 9 bloků homepage a A/B s pouze odlišnou fotografií.
- Konzultace: e-mail bez telefonu, telefon bez e-mailu, neplatné a chybějící údaje, dvojklik, téma a UTM. Trénink a newsletter oddělené. Žádné POST požadavky ani ukládání testovacích dat.
- Šest referencí, filtry, původní AUTOGARD a osm skutečných testových cílů. Lokální odkazy a kotvy se načtou bez 404.
- Fotografie na předepsaných stránkách mají správná ID a manifestové velikosti, PNG deriváty zachovávají alfa kanál.
- Všechna čtyři videa: délka odpovídá zdroji, rozlišení 1280 px, přehrávání i přetočení ke konci, načtení českého VTT, zavření a návrat fokusu. Server vrací správné video/mp4 a 206/416 pro rozsahy bajtů. Neexistující video ukáže srozumitelnou chybu.
- Načítání na zpomaleném mobilním připojení (150 ms, 180 KiB/s); úvod a CTA zůstávají použitelné. Žádný MP4 požadavek před kliknutím.

Srovnávací automatické testy poskytují oběma verzím původní Nunito z lokálních souborů; samostatný test blokuje Google Fonts a ověřuje načtení lokálního písma. Samostatné finální snímky v `screenshots/` pořizuje skutečný místní náhled s načteným původním písmem; 58 souborů pokrývá obě hero varianty i každou routu na desktopu a mobilu.

Ověření se týká testovací implementace. Nezahrnuje produkční odeslání, skutečné doručení e-mailu, odbornou/jazykovou kontrolu titulků, souhlasy k médiím ani potvrzení termínů a obchodních podmínek. Tyto body zůstávají uvedené v kontrolním seznamu.

Titulky: nejvýše 2 řádky, nejvýše 42 znaků na řádek, nejdelší úsek 7,76 s; časové kotvy nezávislého lokálního rozpoznání řeči pro čtyři aktivní videa. Přepis zdroje zachován s opravou názvu Litecom a idiomu pokus–omyl. Automatická shoda slov 84,6–91,2 % není měřítkem jazykové správnosti. Finální poslech člověkem zůstává otevřený.

Vizuální oprava: původní Nunito dodané lokálně; ověřené načtení 400/900 při blokovaném Google Fonts na 1440/1280/768/390 px. Původní a aktuální stránka porovnané se stejným skutečným písmem; shodná geometrie sloupců a nadpisu sekce postupu na desktopu i mobilu. Snímkování odmítne uložit náhradní font.

Podstránky: rozšířená kontrola přiřazení médií o ID 072/074/075/099 a 033/064/071 v obecné šabloně workshopu. Dva nové scénáře kontrolují zachování všech schválených nadpisů a odrážek na 7 obsahových stránkách, dvousloupcové uspořádání s fotografií na desktopu, skládání na mobilu, přednost startu testů a absenci vymyšleného termínu workshopu. Po závěrečném ořezu referenčních portrétů a spojení navazujících bloků prošlo také všech 5 dotčených kontrol.

Revize podle schválených připomínek k v01: 24/24 prošlo po dokončení všech změn. Čtyři nové scénáře kontrolují obrázkové karty, velké konzultační video a CTA, velká písmena a odstranění šipek, automatické otevření aktuálního podmenu, sticky hlavičku, návrat nahoru a fokus, přestavěné čtyři služby, tři zbývající oblasti, načtení autentických případových obrázků a animace všech sedmi HP nadpisů včetně režimu omezeného pohybu. Podrobný seznam: PRIPOMINKY_V01.md.
