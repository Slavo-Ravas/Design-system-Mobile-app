# PLAN: Figma dizajn systém → React Native knižnica + VL Mobile Kit

## Context
Figma súbor „Mobile App Library“ (`9mpQpAPVTVY6FsxGdLL8Yu`) má dobrý základ tokenov, ale nemá kód a agenti ho nevedia správne použiť: popis má jediný komponent mimo ikon. Cieľom je jeden repozitár s knižnicou komponentov a ukážkovou appkou pre iOS a Android. Figma je zdroj pravdy a agenti z knižnice vedia stavať bez hádania.

## Tvoje rozhodnutia
| Téma | Rozhodnutie |
|---|---|
| Písmo | Geist (licencia SIL OFL), váhy Regular, Medium, SemiBold, Bold |
| Téma | Predvolená vždy light, dark sa zapína v nastaveniach appky |
| Dotyk | Input, Select a stredný textový Button 48. Malé prvky vyzerajú ako vo Figme, dotyková plocha sa rozšíri na 48 |
| Prvá vlna | Základ pre formuláre (nižšie). Na webové komponenty vždy upozorniť |
| Ikony | Lucide + značkové a vlastné ikony z Figmy ako SVG |
| Balík / appka | `@vacuumlabs/mobile-ui` (súkromný) / VL Mobile Kit |
| Systémy | iOS 16.4+, Android 10+ |
| Platformy | Rovnaký vzhľad, natívne správanie |
| Kontrast success, warning, info | Nechať podľa Figmy, zapísať ako známy nedostatok prístupnosti |
| Pressed, Disabled, Loading | Presne podľa Figmy (60 %, 50 %, 50 % + spinner). Doplní sa iba chýbajúci Focused |
| Opravy Figmy | Claude pripraví zmeny a texty, do Figmy zapíše až po výslovnom áno |

## Čo potrebujem od teba pred krokom 1
1. Nainštalovať **Xcode 26.4+** z App Store a **Android Studio** (s jedným emulátorom). Na Macu teraz nie sú.
2. Spustiť príkazy, ktoré pýtajú heslo alebo súhlas s licenciou. Dám ti presné znenie.

PLAN.md, CLAUDE.md, tokeny a mapovacia tabuľka vzniknú aj bez nich. Button sa bez nich nedá označiť za hotový.

## Stack
Verzie určuje Expo 58 cez `npx expo install`, nie „latest“ z npm.

- Expo 58, React Native 0.88, React 19.3, Reanimated 4.7, Gesture Handler 3.3, FlashList 2.3
- Uniwind 1.14 (bezplatná verzia) + Tailwind 4.3
- Komponenty z vetvy `uniwind` v React Native Reusables, skopírované a prestylované
- Gorhom Bottom Sheet 5.2, Storybook 11, Jest + `jest-expo`, React Native Testing Library 14
- TypeScript vo verzii zo šablóny Expo (TypeScript 7 až keď ho podporia lint nástroje)
- npm workspaces, vlastný development build namiesto Expo Go

Expo 59 nepoužijem: je na npm šesť dní a nie je označené ako stabilné.

### Riziká, ktoré overí krok 1
| Riziko | Čo urobím, ak zlyhá |
|---|---|
| Bottom Sheet uvádza podporu Reanimated 3 a Gesture Handler 2, Expo 58 má 4.7 a 3.3; má otvorené chyby | Zastavím sa, ukážem chybu a odporučím opravu alebo náhradu. Nič nevymením potichu |
| Storybook 11 s Uniwind nie je zdokumentovaný | Najprv oprava konfigurácie, potom sa ozvem |
| Medzery v názve tohto priečinka môžu rozbiť iOS build | Požiadam ťa o premenovanie priečinka |
| Reusables sú testované na Expo 56 | Rozdiely opravím v skopírovanom kóde |

## Štruktúra
```
PLAN.md, CLAUDE.md, FIGMA-FIXES.md
packages/mobile-ui/       tokeny a komponenty, nič iné
  tokens/figma-variables.json   snímka premenných z Figmy
  scripts/build-theme           vyrobí theme.css z tokenov
  src/theme.css                 generované, needituje sa ručne
  src/components/<nazov>/       komponent, stories, testy, README, *.figma.ts
  src/icons/                    značkové a vlastné SVG
apps/mobile/              Expo Router, TanStack Query a Form, Zustand, Storybook
```
- Automatická kontrola (lint) zakáže v knižnici navigáciu, dáta a stav appky, aj napevno zadané farby a rozmery.
- Tokeny čítam z Figmy cez MCP pripojenie, lebo API na premenné je len pre Enterprise. Aktualizácia je príkaz pre agenta, popísaný v CLAUDE.md.

## Pravidlá prekladu z Figmy
- Názov vlastnosti → prop v camelCase. Dvojica `Show Left Icon` + `Left Icon` → jeden voliteľný prop `leftIcon`.
- `Disabled` a `Loading` zo `State` → `disabled`, `loading`. Pressed a Focused rieši kód.
- **Button:** `size` (large, medium, small), `variant`, `buttonText`, `leftIcon`, `rightIcon`, `version` (text, icon), `disabled`, `loading`. Ikonový Button musí mať popis pre čítačku obrazovky.
- Kolízie (Alert `Title` a `Description`, Chip `Label` a `Icon`) sa zlúčia do jedného voliteľného propu.
- Line height sa prepočíta na body, každá váha písma je samostatný súbor (nutné na Androide), výšky sú minimálne, aby väčšie písmo nič neorezalo.
- Rozdiel medzi Figmou a kódom sa vždy zapíše do `FIGMA-FIXES.md`.

## Upozornenie: čo je skôr pre web
- **V prvej vlne:** rozbaľovacie menu pri `Select`. Na mobile sa otvorí ako bottom sheet.
- **Postavené a prispôsobené mobilu:** Table, Pagination, Scroll Area, Combobox, Button Group, viacmesačný kalendár, Carousel. README každého hovorí, kedy ho nepoužiť.
- **Nepostavené:** `Persian` kalendár, hover stavy, sidebar tokeny, Cursor, Emoji.
- **Nestavať:** Native Components (klávesnica, Face ID, status bar). Sú to makety, appka použije systémové.

## Postup
0. **Dokumenty.** Git repozitár (len lokálne), `PLAN.md` po slovensky, `CLAUDE.md` po anglicky pre agentov, `FIGMA-FIXES.md` s auditom a prioritami.
1. **Dôkaz, že stack funguje.** Prázdna appka a Storybook na iOS aj Androide. Skúška: trieda z knižnice, light/dark, Geist, bottom sheet s inputom a klávesnicou, zoznam, jeden test.
2. **STOP 1: mapovacia tabuľka.** Premenné Reusables ↔ tvoje tokeny v light a dark, vrátane toho, čo chýba na oboch stranách. Až potom kód témy.
3. **Téma**, základné komponenty Text a Icon, Spinner.
4. **STOP 2: Button** vedľa Figmy v light a dark na iOS aj Androide, s Code Connect súborom `button.figma.ts` a návrhom opráv vo Figme.
5. **Zvyšok prvej vlny** v dlhých blokoch:
   - Input, Field, Textarea, Select
   - Checkbox, Radio, Switch
   - Card, Badge, Alert, Divider
   - Bottom Sheet, Top Bar, Bottom Navigation
6. **Appka:** zoznam komponentov, prepínač témy, vzorové prihlásenie, zoznam, detail a nastavenia. Dáta sú ukážkové, bez servera.
7. **STOP 3: čokoľvek, čo opúšťa počítač.** GitHub, Code Connect, cloud build, obchody. Prihlásenie a publikovanie spúšťaš ty, dám ti príkazy.

Commit po každom komponente. Zastavím sa aj vtedy, keď som zablokovaný alebo treba zmeniť niečo schválené.

## Obsah CLAUDE.md
Čo je kde, príkazy, tabuľka tokenov, zoznam komponentov s „kedy použiť / kedy nie“, pravidlá názvov, postup pridania komponentu, definícia hotového, známe nedostatky kontrastu, zákazy (webové elementy, napevno zadané hodnoty, zápis do Figmy a publikovanie bez súhlasu).

## Overenie
Komponent je hotový, keď:
- typová kontrola, lint a testy prejdú (`npm run check`)
- má stories pre všetky varianty a stavy, README a Code Connect súbor
- je porovnaný s Figmou v light a dark na iOS simulátore aj Android emulátore
- je vyskúšaný s čítačkou obrazovky, veľkým písmom a obmedzeným pohybom

Čo sa nedá overiť, napíšem výslovne. TalkBack a VoiceOver v simulátore overím len čiastočne, záverečnú skúšku treba spraviť na skutočnom telefóne. Nakoniec prejdem celú appku na oboch platformách, na malom aj veľkom telefóne.

## Priebeh
| Krok | Stav |
|---|---|
| 0. Dokumenty | Hotové |
| 1. Dôkaz, že stack funguje | Hotové 16. 12. 2026 na iPhone 18 Pro (iOS 27.3) a Android emulátore (API 37): Geist, témy, bottom sheet s inputom a klávesnicou, zoznam, Storybook. Najstaršie systémy (iOS 16.4, Android 10) neoverené |
| 2. Mapovacia tabuľka | Schválená |
| 3. Téma, Text, Icon, Spinner | Hotové na oboch systémoch v rámci Buttonu. Samostatné porovnanie Text a Code Connect pre Text a Icon chýba |
| 4. Button | Porovnaný s Figmou v light a dark na iOS aj Androide. Schválený 16. 12. 2026 |
| 5. Zvyšok prvej vlny | Hotové 16. 12. 2026: Input, Field, Textarea, Select, Checkbox, RadioButton, Switch, Card, Badge, Alert, Divider, Bottom Sheet, Top Bar, Bottom Navigation. Porovnané s Figmou v light a dark na iOS aj Androide, vyskúšané s najväčším písmom. VoiceOver, TalkBack a obmedzený pohyb treba skúsiť na telefóne |
| 5b. Zvyšné komponenty | Hotové 16. 12. 2026: všetko ostatné z Figmy okrem Persian kalendára, Cursor, Emoji a Native Components. Porovnané v light a dark na iOS aj Androide, vyskúšané s veľkým písmom. VoiceOver, TalkBack a obmedzený pohyb treba skúsiť na telefóne |
| 5c. Presné meranie | Hotové 16. 12. 2026: 147 ukážok zmeraných na bod oproti Figme v light a dark na iOS aj Androide, grafy, sheet, toast a karusel porovnané obrázkom. Opravené odchýlky sú v histórii, vedomé rozdiely vo `FIGMA-FIXES.md` |
| 6. Appka | Hotové 16. 12. 2026: malá appka na firemné výdavky (prihlásenie, prehľad, zoznam, detail, nový výdavok, knižnica komponentov, nastavenia s témou). Dáta sú ukážkové, po reštarte sa vrátia na začiatok. Prejdená na iPhone 18 Pro a Android emulátore v light a dark, časť obrazoviek aj s veľkým písmom (Android). Malý telefón a čítačky obrazovky neoverené |
| 8. AI readiness, fáza 1: špecifikácie | Hotové 16. 12. 2026. Všetkých 47 README je v jednom formáte (77 komponentov), zoznam `docs/components.md` a kontrola `npm run check:specs`, ktorá ich porovnáva s kódom a snímkou Figmy |
| 9. AI readiness, fáza 2: tokeny a kontroly | Hotové 16. 12. 2026. Každý token má napísané, na čo slúži (`docs/tokens.md`, `tokens/tokens.json`). `npm run check` zachytí zastaranú tému, token bez účelu a novú premennú z Figmy, o ktorej sa nerozhodlo. Snímka porovnaná so živou Figmou, sedí. Appka má vlastné pravidlá lintu, pribudol `AGENTS.md` a pravidlo „kód vyhráva“. Kontrola beží na GitHube pri každom pull requeste a na `main` |
| 10. AI readiness, fáza 3: Figma | Hotové 17. 12. 2026. Hodnoty variantov sú malými písmenami s `true/false` (572 variantov). 87 komponentov má popis zo špecifikácie a odkaz na ňu na GitHube, odkazy na shadcn sú preč. Typografia je napojená na `Text` cez Code Connect. Code Connect (82 šablón) aj knižnica sú zverejnené 17. 12. 2026. Kontrola zachytí šablónu Code Connect, ktorá číta hodnotu, ktorú Figma nemá. Záznam v `docs/figma-changes.md`. Ďalej fáza 4: pravidlá dizajnu pre mobil |
| 11. AI readiness, fáza 4: pravidlá a vzory obrazoviek | Hotové 17. 12. 2026. 40 pravidiel dizajnu v `docs/design-rules/default.md`, šesť receptov obrazoviek v `docs/screen-recipes.md`, šesť návodov pre Figma agenta v `docs/figma-guidelines/` (komponenty sa generujú zo špecifikácií). Stránka `Templates` vo Figme s 22 obrazovkami v light aj dark. Kontrola zastaví chybné pravidlo aj zastaraný návod. Návody nahráva do Figmy človek (Library → Manage guidelines). Ďalej fáza 5: skills |
| 12. AI readiness, fáza 5: skills | Hotové 17. 12. 2026. Sedem skills v `.claude/skills/`: check-figma, sync-from-figma, add-component, figma-to-screen, screen-to-figma, ui-design-flow, design-rules. Nová kontrola Figmy `scripts/figma-check.mjs` hlási len nové problémy (východiskový stav 303 starších drobností a 60 pomocných komponentov), na živej Figme je čistá. `figma-read.mjs` znova načíta z Figmy hodnoty na porovnanie s appkou a vypíše, čo sa zmenilo. Ďalej: fáza 6 (evals), potom šablóna pre nové projekty (`project.config.json`, new-project, pull-base-updates) |
| 13. AI readiness, fáza 6: evals | Hotové 17. 12. 2026. `evals/`: šesť úloh pre nové obrazovky (cesty, formulár cesty, notifikácie, rozpočet, overenie telefónu, schválenie výdavku), hodnotenie `score.mjs` (lint, typy, očakávané komponenty, `Screen`, stavy, štýly mimo tokenov, prefarbené komponenty) a spúšťač `run.mjs` s variantom bez dokumentácie. Prvý beh úlohy „trips“ (pomocný agent): 0 chýb, 100 % očakávaných komponentov, všetky tri stavy. Príkaz `claude` v počítači nie je prihlásený, celú sadu treba spustiť po prihlásení. Ďalej: šablóna pre nové projekty |
| 14. AI readiness: doplnky podľa webu (balík A) | Hotové 17. 12. 2026. Index komponentov hovorí, že zoznam je úplný (78), ako odpovedať na neexistujúci komponent a kde sú tokeny. Skript `packages/mobile-ui/scripts/figma-publish.sh` zverejní Code Connect (token v okne macOS). 16 nových pravidiel dizajnu (spolu 56): výber komponentov K, formátovanie F, texty W, prístupnosť A, grafy G. Tvoje rozhodnutia: formát podľa jazyka projektu (predvolene angličtina a EUR), farby stavov podľa významu, prázdna hodnota „—“, akcie v detaile. Detail výdavku teraz ukazuje „—“ pri prázdnej poznámke. Ďalej: šablóna pre nové projekty, potom nástroje z balíka B |
| 15. Šablóna pre nové projekty (whitelabel) | Hotové 17. 12. 2026. Všetko o projekte je v jednom súbore `project.config.json`: názov, Figma súbor, GitHub repozitár, názov appky a jej ID v obchodoch, ktoré pravidlá dizajnu platia. Skript `packages/mobile-ui/scripts/project.mjs` z neho nastaví Code Connect (`figma.config.json`) a `apps/mobile/app.json`; skripty pre Figmu a dokumentáciu ho čítajú. Kópia Figmy si ponechá ID komponentov, takže prepojenie s kódom ostáva. Projekt môže mať vlastné pravidlá (`docs/design-rules/project.md`). Skilly `new-project` a `pull-base-updates`, skript `base-updates.mjs` (náhľad a spojenie noviniek zo základu), návod `NEW_PROJECT_GUIDE.md`. Vyskúšané na vymyslenom projekte Acme na kópii repozitára. Ďalej: nástroje z balíka B, plný beh evalov |
| 16. AI readiness: nástroje (balík B) | Hotové 17. 12. 2026. Kontrola pre čítačky obrazovky (`apps/mobile/src/lib/a11y-check.ts`, test `a11y.test.tsx`): každá obrazovka appky a celý katalóg, ovládacie prvky musia mať rolu, názov a stav, polia popis, obrázky opis; chyby nenašla. Prehľad obrazovky z kódu (`scripts/screen-inventory.mjs`) pre kreslenie do Figmy. Stránka na schválenie synchronizácie (`packages/mobile-ui/scripts/sync-review.mjs`, skill `review-sync`). `README.md` pre ľudí. Ďalej: plný beh evalov po prihlásení do `claude` |
| 17. Zladenie s webom, krok 1: názvy a štruktúra | Hotové 17. 12. 2026. Rovnakých deväť skillov ako web: `figma-to-screen` → `figma-to-prototype`, `screen-to-figma` → `prototype-to-figma`, `add-component` je teraz krok 5 (nové komponenty) v `sync-from-figma`. Nové dokumenty ako na webe: `DESIGN_SYSTEM.md` (návod na prototypy, osnova §1–§6) a `docs/templates.md` (šablóny vo Figme). Recepty obrazoviek sú teraz pravidlá R-01…R-06 v `default.md`, `docs/screen-recipes.md` zmizol. `CLAUDE.md` má osnovu webu. Koreňový `scripts/`: `new-prototype.mjs` (prototyp ako priečinok obrazoviek v jednej appke, s obrazovkou All states), `screen-inventory.mjs`, `a11y-check.mjs`. Nové `docs/figma-nodes.json` (87 komponentov) a odtlačky `docs/figma-fingerprints.json` so skriptom `figma-fingerprints.mjs` (zmenené komponenty, kontrola duplikátu Figmy); prvé odtlačky prečítané zo základnej Figmy. Ďalej: krok 2, návod nového projektu |
| 18. Zladenie s webom, krok 2: návod nového projektu | Hotové 17. 12. 2026. `NEW_PROJECT_GUIDE.md` prepísaný po častiach podľa webu: rovnaké vety pre Claude Code („Code the templates“, „Define the design rules“, „Make these screens clickable“, „Redraw the prototype in Figma“, „Run figma-publish“), fázy úlohy v tabuľke, „Show me the prototype“ a obrazovka All states, časť „Finish the assignment (git)“, rozšírené „When something goes wrong“ a podrobné kroky pre guidelines a Code Connect. Opravená chyba z testu webu: po klonovaní `main` sledoval základ, takže GitHub Desktop neponúkol **Publish branch**; skill `new-project` teraz nastaví `branch.main.remote origin` a overí to. Skill kontroluje duplikát Figmy odtlačkami komponentov. Ďalej: krok 3, šablóny |
| 19. Zladenie s webom, krok 3: šablóny | Hotové 17. 12. 2026. Rovnaký postup ako na webe: *"Code the templates"* (`figma-to-prototype`, nová časť: šablónové obrazovky appky sa prerobia podľa stránky Templates), *"Define the design rules"* a *"Update the design rules"* (`design-rules` prepísaný do krokov webu: dá sa šablóny prečítať, dôkazy, odvodenie, otázky, zápis a schválenie). Nová čítacia kontrola stránky Templates `.claude/skills/design-rules/templates-audit.template.js`: v základnej Figme nič ručne nakreslené, chýbajú niektoré stavy (zapísané v `docs/templates.md`). Skript `design-rules.mjs` má voľby `--active`, `--checklist`, `--check` ako web. Názvy rámov a stavov v `docs/templates.md` zodpovedajú Figme. Ďalej: krok 4, prototypy pre úlohy |
| 20. Zladenie s webom, krok 4: prototypy pre úlohy | Hotové 17. 12. 2026. `ui-design-flow` prepísaný podľa webu: meno podľa Jira, vlastná vetva z `main`, rovnaké súbory, časť „Showing the prototype“ (*"Show me the prototype"* otvorí obrazovku All states na iOS simulátore), fáza 5 končí stavom vetvy v gite a postupom (Publish branch, pull request, lokálny merge, zmazanie vetvy). Nový diel `apps/mobile/src/lib/prototype-tools.tsx`: jedno malé polopriehľadné tlačidlo pri pravom okraji každej obrazovky prototypu otvorí bottom sheet s prepínačom variantov A / B / C (na obrazovkách s variantmi) a zoznamom všetkých stavov (na želanie dizajnéra namiesto tlačidla a prepínača vľavo dole, ktoré príliš zasahovali do appky); zoznam je v `features/<name>/states.ts`, `new-prototype.mjs` ho zapojí cez `_layout.tsx`. Vyskúšané na iOS simulátore (otvorenie sheetu, prepnutie variantu, otvorenie stavu) a v teste `prototype-tools.test.tsx`. `prototype-to-figma` kreslí každý stav zo zoznamu na stránku `🧪 <name>`. Android som neskúšal. Ďalej: krok 5, živý test návodu |
| 21. Živý test návodu na nový projekt | Hotové 17. 12. 2026. Návod prebehol na duplikáte Figmy a novom repozitári (`~/Desktop/new-project-mobile`, appka „New Project“): všetkých 87 komponentov zostalo prepojených, odkazy a appka sa riadia `project.config.json`. 7 zistení v `docs/new-project-guide-test.md`, všetky opravené: čistý odkaz na Figmu, snapshot a popisy posielajú do Figmy len rozdiely (5–6 KB namiesto 9 a 56 KB), dlhší limit testov pri prvom spustení, port 8082 a otázka „Open in“ v skille a návode |
| 22. Report AI readiness (DS ARC, 66 %) | Hotové 17. 12. 2026, na vetve `ai-readiness-report-fixes`. Každá špecifikácia má sekciu „Keyboard and system input“ (klávesnica na obrazovke, Return, Android Späť, gestá čítačiek, fyzická klávesnica; čo nemá vstup, to povie), každé pravidlo má „Checked by“ (10 pravidiel o menách overuje `a11y-check`), úvodný riadok, že existujú len komponenty z indexu, a ďalšie blízke vymyslené názvy (`AlertBanner`…). Nové generované súbory: `docs/components.json` (špecifikácie ako dáta v tvare DSDS) a `llms.txt` (vstup pre agentov a crawler). `check:specs` to vyžaduje. Report treba spustiť znova po pushi |
| 23. Report AI readiness, 2. kolo (74 %, 7/7 úloh) | Hotové 17. 12. 2026, na vetve `ai-readiness-report-fixes-2`. Tri pravidlá ostali červené s rovnakým skóre, report ich nespoznal v našom tvare: tabuľka tokenov má stĺpce Token, Purpose, Class, hodnoty, Figma a Source (`tokens.json`); každá špecifikácia má generovanú sekciu „Tokens used“; povolené hodnoty sú tabuľka Value, Meaning, Figma value (zdvojené zoznamy Figmy zmizli); „Checked by“ má slovník DSDS (automated, assisted, manual) aj pri neplatných kombináciách a menuje lint pravidlá. `check:specs` to vyžaduje |
| 24. Zladenie skillov s webom (22. 12.) | Hotové 22. 12. 2026, na vetve `skills-in-step-with-web`. `figma-to-prototype`: rozdiely medzi Figmou a pravidlami rozhoduje dizajnér (predtým v rozpore s `CLAUDE.md`), postup pre najhoršie dáta, štyri kontroly kvality. `prototype-to-figma`: flow zľava doprava, stavy pod krokom, popisy a šípky, pomocné funkcie `figma-helpers.js` prerobené pre mobil; na živej Figme overené len čítaním, kreslenie ešte nie. `new-project`: otázky na vzhľad a vlastné šablóny, odpovede v `project.config.json`. Neprevzaté: `publish-storybook`, `apps/app`, MSW |
| 25. Prototypy pre klienta v telefóne | Pripravené 22. 12. 2026, na vetve `client-preview`. Klientska verzia appky má len zoznam hotových prototypov (`features/prototypes.ts`, `lib/audience.ts`), bez ukážkovej appky, knižnice a nástrojov. Nastavenie buildov pre Expo EAS (`apps/mobile/eas.json`), postup a texty pre Apple v `docs/client-testing.md`. Čaká na firemný Apple Developer účet a účet na Expo; nič sa ešte neposlalo. Ďalej: vlastná ikona, prvý skúšobný prototyp, EAS Update |
| 7. STOP 3 | Čaká na rozhodnutie, čo a kam zverejniť |

`react-native-web` slúži iba na rýchly náhľad v prehliadači počas vývoja. Web nie je cieľová platforma.

### Zistenia pre ďalšie komponenty
- Bottom Sheet potrebuje `keyboardBlurBehavior="restore"`, inak po zavretí klávesnice ostane hore. `android_keyboardInputMode="adjustResize"` nepoužívať, klávesnica zakryje pole.
- Tlačidlo Späť na Androide zatvára sheet. Rieši to komponent Bottom Sheet.
- Sheet, ktorý ešte nebol otvorený, sa nesmie zatvárať (`dismiss`), inak sa už nikdy neotvorí.
- Ikony nerastú s veľkým systémovým písmom. Zatiaľ ponechané, texty pri nich rastú.
- Keď prvku na Androide neskôr pribudne pozadie, môže stratiť zaoblenie. Pomôže nový `key` pri zmene (Calendar).
- Sady ikon majú spolu asi 2 MB, preto sa importujú zvlášť (`@vacuumlabs/mobile-ui/flags`).
