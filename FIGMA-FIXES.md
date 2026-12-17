# Opravy vo Figme

Zdroj: súbor „Mobile App Library“ (`9mpQpAPVTVY6FsxGdLL8Yu`), audit 15. 12. 2026.
Do Figmy sa nič nezapisuje bez výslovného súhlasu. Stav: ☐ otvorené, ☑ hotové, ⊘ zámerne ponechané.

## P0: najdôležitejšie
| Stav | Čo | Návrh | Pomáha |
|---|---|---|---|
| ☑ | Z komponentov má popis iba Aspect Ratio | Hotové 17. 12. 2026: 87 popisov vygenerovaných zo špecifikácií v kóde, s odkazom na špecifikáciu (`docs/figma-changes.md`) | agentom |
| ☐ | Input a Select majú výšku 36, stredný textový Button 36 | Zvýšiť na 48 (`button-height-default`, `input-height-default`) | kódu |
| ☐ | Alert má dvakrát `Title` a `Description`, Chip dvakrát `Label` a `Icon` (raz text alebo ikona, raz prepínač) | Prepínače premenovať na `Show Title`, `Show Description`, `Show Label`, `Show Icon` | obom |
| ☐ | Alert Success, Warning, Error a Info majú v dark rovnaké svetlé pozadie ako v light, na tmavej obrazovke svietia. Červený text na ňom má v dark kontrast asi 2,5 (treba 4,5) | Pridať tmavé pozadia pre dark. Kód zatiaľ kopíruje Figmu | obom |
| ☐ | Dva rôzne komponenty s názvom `Toggle` (stránky Switch a Toggle) | Ten na stránke Switch premenovať na `Switch / Control` | obom |
| ⊘ | Kontrast textu: warning 2,64 light a 3,35 dark; success 3,15 oba; info 3,38 light (treba 4,5) | Rozhodnuté: nechať podľa Figmy | prístupnosť |
| ☐ | Kontrast: text na destructive 4,41 light | Rozhodnuté: `base/destructive-foreground` zmeniť na `#ffffff` (4,83). Kód to už má | prístupnosť |
| ☐ | Kontrast: `muted-foreground` na `muted` 4,35 light | Otvorené, treba 4,5. V kóde ostáva hodnota z Figmy | prístupnosť |

## P1: dôležité pre kód
| Stav | Čo | Návrh |
|---|---|---|
| ☑ | Prepínače sú raz `Off/On`, inokedy `No/Yes` alebo `False/True` | Hotové 17. 12. 2026: všade `false/true`, všetky hodnoty variantov malými písmenami (`docs/figma-changes.md`) |
| ☐ | Názvy vlastností končia dvojbodkou (`Label:`) | Odstrániť dvojbodku |
| ☐ | BottomSheetFooter: `Property 2=Horizonatal` | `Orientation=horizontal` |
| ☐ | Button a Floating Button: `Version=ico-button`, `Variant=with-label/icon` | `Version=text/icon` v oboch |
| ☐ | Stav je v `State`, inde vo `Variant` (Input - Complex) | Vždy `State` |
| ☐ | Button nemá stav Focused | Doplniť podľa kódu |
| ⊘ | Pressed 60 %, Disabled 50 %, Loading ako Disabled | Rozhodnuté: nechať podľa Figmy |
| ☐ | Button: chýba 20 zo 144 kombinácií (ikonový Destructive vo veľkosti Large a Small, všetky ikonové Link) | Destructive doplniť. Link s ikonou nekresliť, kód ho nedovolí |
| ☐ | Button Large Secondary má text 14/20, ostatné Large 16/24 | Zjednotiť na 16/24. Kód to už má |
| ☐ | Button Default v Pressed, Disabled a Loading stmavuje len pozadie, ostatné varianty celé tlačidlo | Zjednotiť na priehľadnosť celého tlačidla, alebo potvrdiť, že je to zámer. Kód kopíruje Figmu |
| ☐ | Chip nemá Pressed ani Disabled | Doplniť |
| ☐ | Select nemá stav Error | Doplniť podľa Inputu. Kód ho má |
| ☐ | RadioButton a Switch nemajú Disabled ani Pressed | Doplniť podľa Checkboxu. Kód ich má |
| ☐ | Field s `Data Invalid=true` má vnútri Input so šedým okrajom | Vnútri použiť Input v stave `error` |
| ☐ | Strana ovládača sa volá raz `Checkbox`, inokedy `Control` a `Toggle`. Rámček je raz `Box`, inokedy `Type` | Všade `Control Position` a `Box` |
| ☐ | Badge: `green-success`, `orange-pending`, `red-error`, `blue-info` | `success`, `pending`, `error`, `info` |
| ☐ | Input: `Addon 1` až `Addon 4` | `Left Addon` a `Right Addon` |
| ☐ | Popisky Checkboxu, Radia, Switchu a nadpis Card majú výšku riadka 14 a 16, na dvoch riadkoch sa zrazia a orežú dĺžne | `leading-normal`. Kód to už má |
| ☐ | Dragger v Bottom Sheet (`muted`) je na bielom takmer neviditeľný | Tmavší odtieň, napríklad `border` alebo `muted-foreground` |
| ☐ | `custom/orange-500 dark:orange-600` odkazuje na žltú | Presmerovať na orange |
| ☐ | Popisy success, warning a info hovoria „Error and deletion action color“ | Opraviť texty |
| ☐ | `heading-xl`, `heading-lg`, `heading-md` majú rovnako 30/36 | Odstupňovať alebo zlúčiť |
| ☐ | Štýly: extrabold používa Black, black používa ExtraBold, thin používa ExtraLight, italic nie je kurzíva | Opraviť alebo zmazať |

## P2: upratanie
| Stav | Čo | Návrh |
|---|---|---|
| ☐ | Okolo 280 textových štýlov, komponenty používajú 15 | Nechať používané |
| ☐ | 294 medzier a 26 zaoblení bez tokenu (najviac Checkbox, Calendar, Table) | Napojiť na tokeny |
| ☐ | 20 textov bez štýlu (Item, Bottom Navigation, Scroll Area…) | Priradiť štýl |
| ☐ | Hover stavy, sidebar tokeny, `Persian` kalendár, breakpointy | Odstrániť, ak sa na mobile nepoužijú |
| ☐ | Značkové ikony už nie sú v Lucide | Presunúť z Icons do Assets |
| ☐ | Preklepy v názvoch ikon: `Uzbekista N`, `andorra`, `Sao Tome and Prince`, `Etherium`, `Lightcoin`, `DevianArt`, `Youtube Music`, `Google Podcast`. V Chart / Card `Footer Descripion Text` | Opraviť. Keď sa opravia, treba upraviť aj kód (`build-icon-sets.mjs`, súbory `*.figma.ts`) |
| ☐ | Chýbajú návrhy pre veľké písmo, otvorenú klávesnicu a malý telefón | Doplniť vzorové obrazovky |

## Rozdiely medzi Figmou a kódom
Pribúdajú pri každom komponente.

| Komponent | Figma | Kód | Prečo |
|---|---|---|---|
| Button | Medium textový 36 vysoký | 48 | Dotyková plocha, rozhodnuté |
| Button | Text na Destructive `#fef2f2` | `#ffffff` | Kontrast, rozhodnuté |
| Button | Large Secondary má text 14/20 | 16/24 | Zhodne s ostatnými Large |
| Button | Focused chýba | Krúžok 3 body `focus-ring`, pri Destructive `focus-ring-destructive` | Štýly `focus/default` a `focus/destructive` vo Figme existujú |
| Button | Ikonový Link sa dá zvoliť, ale nie je nakreslený | Nedá sa použiť | Nebolo by vidno, že je to odkaz |
| Input, Select | 36 vysoké | 48 | Dotyková plocha, rozhodnuté |
| Input | `Addon 1` až `Addon 4` | `leftAddon`, `rightAddon` | Dve miesta, do každého sa zmestí viac prvkov |
| Field | Pri chybe sčervenie popisok a pomoc | Aj okraj poľa. Text chyby nahradí pomocný text | Zhodne s Input Error |
| Field | Dotyk odkazu je len text | Zväčšená dotyková plocha, pri veľkom písme sa zalomí pod popisok | Dotyk a prístupnosť |
| Select | Položky menu 36 vysoké, sheet bez nadpisu, šípky na posúvanie | 48, nadpis so zatváracím tlačidlom, bez šípok | Dotyk, čítačky obrazovky, na mobile sa posúva prstom |
| Select | Error chýba | Doplnený | Zhodne s Inputom |
| Checkbox, RadioButton, Switch | `Checkbox` / `Control` / `Toggle` = Left, Right | `controlPosition` | Jeden názov pre to isté |
| Krátke texty v komponentoch | Výška riadka 14 a 16 | 20 a 24, poloha textu je rovnaká na bod | Dĺžne a texty na dva riadky |
| RadioButton, Switch | Disabled a Pressed chýbajú | Doplnené podľa Checkboxu | Potrebné v každom formulári |
| Badge | Názvy variantov s farbou | `success`, `pending`, `error`, `info` | Názov podľa významu |
| Bottom Sheet | Expandable má pevné polohy z makety | Otvorí sa na polovicu, dá sa vytiahnuť na celú výšku | Platí pre každú veľkosť telefónu |
| Top Bar | Dva komponenty, Top Bar a Nav Bar, so stavovým riadkom | Jeden `TopBar`, stavový riadok kreslí systém | Menej skladania |
| Top Bar, Bottom Navigation | – | Text rastie so systémom najviac na 150 % | Inak by z popisku ostalo „L…“ |
| Text | H1 je ExtraBold | Bold | ExtraBold nie je medzi štyrmi váhami |
| Spinner | `Icon` sa dá vymeniť | Vždy LoaderCircle | Jeden vzhľad čakania v celej appke |
| Alert | Vo farebnom Alerte v dark nevidno tlačidlo (biela na svetlej) | Tlačidlo má tmavé pozadie | Inak sa nedá prečítať. Vyriešia to tmavé pozadia Alertu |
| Accordion | Až 8 pevných položiek ako prepínače | `items`, ľubovoľný počet | Obsah prichádza z dát |
| Avatar | – | Iniciály nerastú so systémovým písmom | Kruh má pevnú veľkosť |
| Blockquote | Kurzíva | Bez kurzívy | Geist v appke kurzívu nemá |
| Button Group, Floating Button s textom, Input OTP, Search Input, Date Picker, Time Picker, Time Presets | 36 vysoké | 48 | Dotyková plocha |
| Calendar | Dotyk 32, mesiace vedľa seba aj pod sebou | Krúžok 32, dotyk 40, mesiace vždy pod sebou, mesiac má vždy 6 riadkov | Dotyk, šírka telefónu, výška neskáče |
| Calendar | `Persian` | Nepostavený | Vyžiadal by si ďalšiu knižnicu |
| Carousel | `Breakpoint` lg, md, sm, šípky po stranách | `itemsPerView`, šípky pod obrázkami | Breakpoint je webový pojem, šípky by ukrojili zo šírky |
| Combobox | Menu pod poľom, typ `With Group Label` | Sheet na celú výšku s hľadaním, popisok dáva Field | Pri otvorenej klávesnici by na menu nebolo miesto |
| Code | – | Dlhé riadky sa posúvajú do strany | Šírka telefónu |
| Grafy | Popisy a čísla v grafe | Rastú najviac na 150 % | Inak sa prekryjú |
| Grafy | Pevné dáta v makete | Vykreslené z dát, dotyk ukáže presné hodnoty | |
| Grafy | Krivka prechádza aj mierne nad najvyšší bod | Nikdy nejde nad ani pod hodnoty | Inak by graf ukazoval číslo, ktoré neexistuje |
| Grafy | Koláč, prstenec a Radial bez legendy | Legenda je zapnutá, dá sa vypnúť | Bez nej nie je jasné, čo farba znamená |
| Chart / Radial | Čiary mriežky `#cccccc` | `border` | Pevná farba, vo Figme chýba token |
| Chart / Radar | `Grid Custom`: z mriežky len vonkajšia línia | Nepostavené, najbližšie je `showAxes={false}` | Vzhľad sa dá dosiahnuť takmer rovnako |
| Chart / Bar, Mixed | Legenda Item 1 až 5 | Bez legendy | Názvy sú už pri stĺpcoch |
| Chip | Pressed a Disabled chýbajú | Doplnené | Filter sa musí dať vypnúť |
| Pagination | Previous a Next slovom, viac čísel | Predvolene len šípky, najviac tri čísla | Šírka telefónu |
| Scroll Area | Vlastný posúvač | Posúvač systému | Natívne správanie |
| Sonner | Viac správ naraz | `toast()`, jedna správa hore, dá sa odsunúť prstom | Dole by ju zakryla klávesnica a lišta |
| Table | Pevné stĺpce | Posúva sa do strany, keď sa nezmestí | Šírka telefónu |
| Tabs | `Style` | `variant` | Zhodne s ostatnými. Dotyková plocha je 48 |
| Time Picker | Vlastné okno so sekundami | Výber systému bez sekúnd | Natívne správanie |
| Combobox | Text prázdneho poľa čierny | `muted-foreground` | Aby bolo vidno, že nie je vybraté nič |
| Blockquote, List | Vonkajší okraj 24 | Bez okraja | Medzery určuje obrazovka |
| Slider | Posúvač siaha po okraj | Na koncoch ostáva celý v koľajnici | Inak by presahoval obsah |
| Input Button Group | Pole má na strane tlačidla bez okraja | Má celý okraj | Krúžok Focused musí byť celý |
| Toggle | `State=pressed` | Prop `pressed` | Je to hodnota, nie dotyk |
| Social Media Icon | Čierne logá sú čierne aj v dark | V dark sú biele | Inak ich nevidno |
| Ikony | Preklepy v názvoch | Opravené v kóde | Pozri P2 |
| Cursor, Emoji, Persian kalendár, hover stavy, obrázky vo výplniach | Vo Figme sú | Nepostavené | Na telefóne nemajú využitie |

## Pripravené texty a zmeny pre Figmu
Zapíšu sa až po súhlase. Popisy komponentov nižšie nahradili 17. 12. 2026 anglické popisy vygenerované zo špecifikácií (`packages/mobile-ui/docs/figma-descriptions.json`). Ostávajú tu ako podklad pre zmeny komponentov.

**Button, popis:** „Spúšťa akciu. Default je hlavná akcia, jedna na obrazovku. Secondary a Outline sú vedľajšie akcie, Ghost tiché akcie v lištách, Link akcia v texte, Destructive mazanie. Nepoužívať na prepínanie nastavení (Switch) ani na pohyb medzi hlavnými sekciami (Bottom Navigation).“

**Spinner, popis:** „Ukazuje, že sa niečo deje a nevieme, ako dlho to potrvá. V tlačidle použiť State=loading, nie samostatný Spinner.“

**Button, zmeny:** Medium textový na 48, text Large Secondary na 16/24, doplniť State=focused a ikonový Destructive Large a Small, `Version` premenovať na text/icon.

**Field, popis:** „Popisok, pomoc a chyba okolo jedného Inputu, Textarey alebo Selectu. Používať pri každom poli formulára. Nie pre Checkbox, RadioButton a Switch, tie majú vlastný popisok.“

**Input, popis:** „Jeden riadok textu: meno, e-mail, suma, hľadanie. Vkladať do Fieldu. Nie na dlhý text (Textarea) ani výber zo známych možností (Select, RadioButton).“

**Textarea, popis:** „Text na viac riadkov: správa, poznámka. Rastie s obsahom. Nie na krátke hodnoty (Input).“

**Select, popis:** „Jedna voľba z piatich a viac možností. Otvorí bottom sheet. Pri dvoch až štyroch možnostiach použiť RadioButton, na zapnuté a vypnuté Switch.“

**Checkbox, popis:** „Zapína jednu možnosť nezávisle od ostatných: súhlas, výber viacerých položiek. Nie na nastavenie, ktoré platí hneď (Switch).“

**RadioButton, popis:** „Presne jedna voľba z dvoch až štyroch viditeľných možností. Pri viacerých možnostiach Select.“

**Switch, popis:** „Zapína a vypína nastavenie, platí okamžite. Nie na voľbu, ktorá sa potvrdzuje tlačidlom (Checkbox).“

**Card, popis:** „Spája veci, ktoré patria k sebe: súhrn, ponuka, malý formulár. Nie na každý riadok dlhého zoznamu.“

**Badge, popis:** „Krátky stav alebo kategória, jedno až dve slová. Nedá sa stlačiť.“

**Alert, popis:** „Správa, ktorá ostáva na stránke a týka sa celej obrazovky alebo sekcie. Nie na chybu jedného poľa (Field).“

**Divider, popis:** „Tenká čiara medzi riadkami alebo sekciami, keď nestačí medzera.“

**Bottom Sheet, popis:** „Krátka úloha alebo voľba k aktuálnej obrazovke: filter, malý formulár, detail. Nie na dlhý postup s viacerými krokmi.“

**Top Bar, popis:** „Názov obrazovky, cesta späť a jedna až dve akcie. Scroll=true použiť, keď sa obsah pod lištou posunul.“

**Bottom Navigation, popis:** „Prepína tri až päť hlavných sekcií appky. Nie na akcie ani kroky postupu.“

**Accordion, popis:** „Otázky, ktoré po ťuknutí ukážu odpoveď. Nie na obsah, ktorý musí vidieť každý.“

**Avatar, popis:** „Človek alebo tím v malom kruhu. Bez fotky ukáže iniciály. Nie na logá služieb.“

**Badge Number, popis:** „Malý počet, napríklad neprečítané správy. Nad 99 ukáže 99+.“

**Blockquote, popis:** „Citát oddelený od textu. Nie na upozornenia (Alert).“

**ButtonGroup, popis:** „Dve až štyri krátke akcie rovnakej dôležitosti spojené do jedného celku. Skôr webový prvok, na mobile najprv zvážiť jedno tlačidlo. Nie na výber hodnoty (Toggle Group).“

**Calendar, popis:** „Výber dňa alebo obdobia, keď pomáha vidieť dni vedľa seba. Vo formulári použiť Date Picker.“

**Carousel, popis:** „Pár obrázkov alebo kariet, ktoré sa posúvajú prstom. Nie na dôležitý obsah, veľa ľudí ho neposunie.“

**Chart, popis:** „Čísla, pri ktorých tvar povie viac než hodnota. Jedno alebo dve čísla stačí napísať.“

**Chip, popis:** „Filter, ktorý sa zapína a vypína nad zoznamom. Nie na stav (Badge) ani akciu (Button).“

**Combobox, popis:** „Výber z dlhého zoznamu s hľadaním, nad 15 možností. Otvorí sheet na celú výšku. Pri kratšom zozname Select.“

**Date Picker, popis:** „Pole formulára pre dátum alebo obdobie. Otvorí kalendár v bottom sheete.“

**Time Picker, popis:** „Pole formulára pre čas. Otvorí výber času daného systému.“

**Empty, popis:** „Prázdny zoznam alebo žiadne výsledky: prečo je prázdny a čo urobiť ďalej. Nie na chyby (Alert).“

**Floating Button, popis:** „Hlavná akcia obrazovky nad obsahom, najviac jedna. Nie na uloženie formulára.“

**Input - Complex, popis:** „Pole s popiskom vnútri, pre prihlásenie a platbu. V jednom formulári nemiešať s Field a Input.“

**InputOTP, popis:** „Jednorazový kód zo SMS alebo PIN. Nie na heslo.“

**Item, popis:** „Riadok s obrázkom, textom a akciou: nastavenia, menu, krátky zoznam.“

**Pagination, popis:** „Pohyb po číslovaných stranách. Webový prvok, v bežnom zozname radšej načítavať pri posúvaní.“

**Progress, popis:** „Koľko je hotové, keď poznáme koniec. Inak Spinner.“

**Scroll Area, popis:** „Vlastné posúvanie vnútri obrazovky, najmä rad do strany. Zvislé je webový prvok.“

**Search Bar, popis:** „Hľadanie v appke. Search Top Bar nahrádza Top Bar na obrazovke hľadania.“

**Skeleton, popis:** „Sivé tvary pri prvom načítaní obrazovky. Nie po akcii (Button Loading).“

**Slider, popis:** „Číslo alebo rozsah ťahaním, keď nezáleží na presnosti. Hodnotu vypísať vedľa.“

**Table, popis:** „Pár stĺpcov na porovnanie. Webový prvok, na mobile je skoro vždy lepší zoznam.“

**Tabs, popis:** „Prepína dve až štyri časti jednej obrazovky. Nie hlavné sekcie (Bottom Navigation).“

**Sonner, popis:** „Krátka správa, ktorá sama zmizne: uložené, odoslané, zmazané s možnosťou vrátiť. Nie na chyby, ktoré treba riešiť (Alert).“

**Toggle, popis:** „Tlačidlo, ktoré ostane stlačené: tučné písmo, deň alebo týždeň. Nie na nastavenia (Switch).“
