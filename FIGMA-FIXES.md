# Opravy vo Figme

Zdroj: súbor „Mobile App Library“ (`9mpQpAPVTVY6FsxGdLL8Yu`), audit 15. 12. 2026.
Do Figmy sa nič nezapisuje bez výslovného súhlasu. Stav: ☐ otvorené, ☑ hotové, ⊘ zámerne ponechané.

## P0: najdôležitejšie
| Stav | Čo | Návrh | Pomáha |
|---|---|---|---|
| ☐ | Z komponentov má popis iba Aspect Ratio | Claude pripraví text ku každému komponentu: čo to je, kedy použiť, kedy nie | agentom |
| ☐ | Input a Select majú výšku 36, stredný textový Button 36 | Zvýšiť na 48 (`button-height-default`, `input-height-default`) | kódu |
| ☐ | Alert má dvakrát `Title` a `Description`, Chip dvakrát `Label` a `Icon` (raz text alebo ikona, raz prepínač) | Prepínače premenovať na `Show Title`, `Show Description`, `Show Label`, `Show Icon` | obom |
| ☐ | Dva rôzne komponenty s názvom `Toggle` (stránky Switch a Toggle) | Ten na stránke Switch premenovať na `Switch / Control` | obom |
| ⊘ | Kontrast textu: warning 2,64 light a 3,35 dark; success 3,15 oba; info 3,38 light (treba 4,5) | Rozhodnuté: nechať podľa Figmy | prístupnosť |
| ☐ | Kontrast: destructive 4,41 light; `muted-foreground` na `muted` 4,35 light | Rozhodnúť pri mapovacej tabuľke | prístupnosť |

## P1: dôležité pre kód
| Stav | Čo | Návrh |
|---|---|---|
| ☐ | Prepínače sú raz `Off/On`, inokedy `No/Yes` alebo `False/True` | Všade `False/True` |
| ☐ | Názvy vlastností končia dvojbodkou (`Label:`) | Odstrániť dvojbodku |
| ☐ | BottomSheetFooter: `Property 2=Horizonatal` | `Orientation=Horizontal` |
| ☐ | Button a Floating Button: `Version=Ico button`, `Variant=with label/icon` | `Version=Text/Icon` v oboch |
| ☐ | Stav je v `State`, inde vo `Variant` (Input - Complex) | Vždy `State` |
| ☐ | Button nemá stav Focused | Doplniť podľa kódu |
| ⊘ | Pressed 60 %, Disabled 50 %, Loading ako Disabled | Rozhodnuté: nechať podľa Figmy |
| ☐ | Button: chýba 20 zo 144 kombinácií (ikonový Destructive vo veľkosti Large a Small, všetky ikonové Link) | Destructive doplniť. Link s ikonou nekresliť, kód ho nedovolí |
| ☐ | Chip nemá Pressed ani Disabled | Doplniť |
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
| ☐ | Chýbajú návrhy pre veľké písmo, otvorenú klávesnicu a malý telefón | Doplniť vzorové obrazovky |

## Rozdiely medzi Figmou a kódom
Pribúdajú pri každom komponente.
