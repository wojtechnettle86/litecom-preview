# Litecom — průvodce prezentací

Spusťte `SPUSTIT-NAHLED.cmd` v hlavní složce projektu. Otevřete http://127.0.0.1:4186/review/index.html. Je potřeba nainstalovaný Node.js; běžné prohlížení nepotřebuje npm, Python ani připojení ke Google Drive.

## Doporučený průchod (10–15 minut)

1. Homepage A a B: stejné sdělení a rozložení, pouze dvě předepsané fotografie. Devět bloků, čísla pod úvodem, čtyři problémy a tři statické reference.
2. S čím pomáháme → Řízení, Vedení lidí, Obchod a Předání firmy. U každé ukažte situace, metodu, skutečnou referenci, související test a cestu ke konzultaci s přeneseným tématem.
3. Na úvodu přehrajte Jak pracujeme, Proč začínáme diagnostikou a Proč jsem založil Litecom. Ukázat lze české titulky a přetáčení. Na O Litecomu je také celé video o účelech firmy.
4. Otestujte se: osm samostatných vstupů. Testy pokračují na původní skutečné dotazníky, kde zůstalo vyhodnocení. Lokální kopie nevytváří zkušební otázky ani skóre.
5. Komunikační trénink: fotografie DSC_0524, čtyřsnímková galerie, samostatný formulář zájmu a FAQ. Fotografie jsou obecně označené jako z akce Litecomu, nepřisuzují se nepotvrzenému termínu. Pro záznam tréninku je označený náhled a odkaz na oficiální archiv.
6. Konzultace: vyzkoušejte prázdné pole, neplatný e-mail a jméno s jediným kontaktem. Testovací potvrzení výslovně říká, že se zpráva neodeslala. Zájem o trénink a newsletter mají vlastní cesty.
7. Mobil: rozbalte menu, přejděte na službu a zkontrolujte formulář a fotografie. V přehledu jsou snímky všech 28 rout a obou variant úvodu, celkem 58 snímků na 1440 a 390 px.

## Co rozhodnout s kolegou / klientem

- Výběr hero A/B, aktuálnost týmu, kontaktů, statistik, referencí a oprávnění k použití médií.
- Rozsah a obchodní podmínky úvodní konzultace a navazující diagnostiky.
- Potvrzení termínu 15.–18. 3. 2027 / OREA Santon Brno, ceny, kapacity, programu a podmínek účasti.
- Dodání schváleného tréninkového záznamu nebo videoreference; kontrola automatických titulků proti zvuku.
- Právní texty, skutečné endpointy a příjemci formulářů, newsletter a ověření doručení přehledu 15 chyb s odsouhlasenými testovacími údaji.
- Schválení budoucího hostingu videí, produkční migrace a měření. Veřejné preview se zatím nenasazovalo.

Podrobnosti: `KONTROLA_PREDANI.md`, `AUDIT_ZADANI.md`, `PREDANI.md`. Produkční web ani kampaně se neměnily. Původní tři styly jsou beze změny; fotografie a obsah jsou doplněné podle zadání.


Aktualizace HP: sjednocená výška a zarovnání referencí, nadpisy a texty problémových karet od horního okraje, původní komponenty pro video a text. Původní tři CSS zůstávají shodné; samotná shoda CSS není důkazem shodného rozložení. Odkazy formulářů a patičky vedou na https://www.litecom.cz/cs/ochrana-osobnich-udaju-gdpr . Přehled technické kontroly titulků: review/caption-check.json.


Oprava vizuální shody HP: původní Nunito je přiložené lokálně (assets/fonts, včetně licence), aby výpadek Google Fonts neměnil zalomení a výšky sekcí. Původní tři CSS zůstávají zachované. Obnovené původní wrap/about-grid, tests-intro a výrazné tlačítko pod referencemi; statické reference používají původní krémovou plochu bez přidaných bílých boxů. Srovnávací test používá skutečné stejné písmo pro obě verze a ověřuje také geometrii původní sekce postupu. Změny počtu a pořadí bloků, tři statické reference a videa jsou předepsané v 00/01/04 a zůstávají zachované.


Podstránky a fotografie: doplněné motivy mapy 04 pro Jak pracujeme (074), Blog (072), prodejní test (099), finanční test (075) a obecnou šablonu workshopu (033/064/071). Hlavní služby, diagnostika a komunikační trénink mají předepsaný hlavní snímek vedle souvisejícího copy v původním about-grid; další obsah členěný podle schválených nadpisů do původních two-column sekcí. Testové fotografie jsou pod vstupním CTA a nezdržují začátek testu. Žádné nové termíny workshopu ani vymyšlené klientské fotografie.


## Schválené připomínky k v01

Následné připomínky z dokumentu Web litecom-pripominky-k-v01.docx uživatel výslovně schválil k zapracování a zveřejnění na stejném testovacím odkazu. V dotčených částech nahrazují starší podobu návrhu: velká písmena a odstranění šipek v tlačítkách, hierarchie CTA s okrajem, sticky hlavička, podmenu aktuální oblasti, návrat nahoru, animace hlavních HP nadpisů, obrázkové karty, větší videa a konzultační blok na modrém fotografickém podkladu. Čtyři hlavní služby používají novou zadanou skladbu s jednou případovou sekcí a třemi ostatními oblastmi před newsletterem.

Přesný kontrolní seznam všech bodů: review/PRIPOMINKY_V01.md. Oba dříve chybějící obrazové podklady referencí jsou převzaté z konkrétních původních případových studií Litecomu; Pavel Pinter je doložen obrazem vozidla TANKER, nikoli odhadnutým portrétem. Zdrojový manifest: review/reference-photo-sources.json. Produkční formuláře a původní klientská schválení zůstávají oddělené od této revize vzhledu.
