# Mapovanie tém: React Native Reusables ↔ Figma

Stav: **schválené 15. 12. 2026**, vrátane bielej pre `destructive-foreground`. Z tabuľky vzniká `src/theme.css` príkazom `npm run build:theme`. Osemmiestne hodnoty majú na konci priehľadnosť.

## 1. Priama zhoda
Reusables premennú pozná a Figma ju má pod rovnakým názvom.

| Premenná v kóde | Figma | Light | Dark |
|---|---|---|---|
| `background` | `base/background` | `#ffffff` | `#0a0a0a` |
| `foreground` | `base/foreground` | `#0a0a0a` | `#fafafa` |
| `card` | `base/card` | `#ffffff` | `#171717` |
| `card-foreground` | `base/card-foreground` | `#0a0a0a` | `#fafafa` |
| `popover` | `base/popover` | `#ffffff` | `#262626` |
| `popover-foreground` | `base/popover-foreground` | `#0a0a0a` | `#fafafa` |
| `primary` | `base/primary` | `#0c4a6e` | `#bae6fd` |
| `primary-foreground` | `base/primary-foreground` | `#fafafa` | `#171717` |
| `secondary` | `base/secondary` | `#f5f5f5` | `#262626` |
| `secondary-foreground` | `base/secondary-foreground` | `#171717` | `#fafafa` |
| `muted` | `base/muted` | `#f5f5f5` | `#262626` |
| `muted-foreground` | `base/muted-foreground` | `#737373` | `#a3a3a3` |
| `accent` | `base/accent` | `#f5f5f5` | `#404040` |
| `accent-foreground` | `base/accent-foreground` | `#171717` | `#fafafa` |
| `destructive` | `base/destructive` | `#dc2626` | `#f87171` |
| `border` | `base/border` | `#e5e5e5` | `#ffffff1a` |
| `input` | `base/input` | `#e5e5e5` | `#ffffff26` |
| `ring` | `base/ring` | `#a3a3a3` | `#737373` |
| `chart-1` | `base/chart-1` | `#ea580c` | `#1d4ed8` |
| `chart-2` | `base/chart-2` | `#0d9488` | `#10b981` |
| `chart-3` | `base/chart-3` | `#164e63` | `#f59e0b` |
| `chart-4` | `base/chart-4` | `#fbbf24` | `#a855f7` |
| `chart-5` | `base/chart-5` | `#f59e0b` | `#f43f5e` |

`--radius`: základ 10, odvodené `sm` 6, `md` 8, `lg` 10, `xl` 14. Figma má rovnaké hodnoty.
Písmo, veľkosti textu, medzery a tiene majú vo Figme rovnakú stupnicu ako Tailwind.

## 2. Chýba v Reusables, Figma ju má
| Premenná v kóde | Figma | Light | Dark |
|---|---|---|---|
| `destructive-foreground` | `base/destructive-foreground` (Figma má `#fef2f2`) | `#ffffff` | `#ffffff` |
| `success` | `base/success` | `#16a34a` | `#16a34a` |
| `success-foreground` | `base/success-foreground` | `#f0fdf4` | `#f0fdf4` |
| `warning` | `base/warning` | `#f97316` | `#ea580c` |
| `warning-foreground` | `base/warning-foreground` | `#fff7ed` | `#fff7ed` |
| `info` | `base/info` | `#3b82f6` | `#2563eb` |
| `info-foreground` | `base/info-foreground` | `#eff6ff` | `#eff6ff` |

## 3. Figma ju má, ale názov sa nedá použiť v kóde
| Navrhovaný názov | Figma | Light | Dark | Kde sa použije |
|---|---|---|---|---|
| `field` | `custom/background dark:input\30` | `#ffffff` | `#ffffff0b` | pozadie Input, Select, Checkbox, Outline Button |
| `destructive-fill` | `custom/destructive dark:destructive\60` | `#dc2626` | `#f8717199` | výplň Destructive Buttonu a Badge |
| `selected` | `custom/bg-primary\5 dark:bg-primary\10` | `#1717170d` | `#ffffff1a` | vybraný riadok Checkbox, Radio, Switch |
| `switch-track` | `custom/input dark:input\80` | `#e5e5e5` | `#ffffff1f` | vypnutý Switch |
| `focus-ring` | `custom/outline` | `#a3a3a380` | `#73737380` | obrys Focused |
| `destructive-surface` | `base/destructive-foreground` | `#fef2f2` | `#fef2f2` | pozadie Alertu Error. V kóde je `destructive-foreground` biela, preto vlastný názov |
| `focus-ring-destructive` | `custom/destructive\20 dark:destructive\40` | `#dc262633` | `#f8717166` | obrys Focused pri chybe |

## 4. Chýba vo Figme
| Premenná | Návrh | Prečo |
|---|---|---|
| `overlay` | čierna 60 %, `#00000099` v light aj dark | Stmavenie za sheetom ide vo Figme priamo na `black` |
| `control-height` | 48 | Tvoje rozhodnutie, Figma má 36 |

## 5. Nepreberá sa
| Figma | Dôvod |
|---|---|
| `base/sidebar-*` | Webový bočný panel, označený „not used“ |
| `alpha/*` | Napodobňuje priehľadnosť, kód použije skutočnú |
| `base/ring-offset`, `base/scroll-border` | Rovnaké hodnoty ako `background` a `border` |
| `custom/border dark:input-dark` | Rovnaké hodnoty ako `input` |
| `custom/blue-500…`, `green-600…` | Rovnaké hodnoty ako `info` a `success` |
| `custom/orange-500…` | Odkazuje na žltú, použije sa `warning` |
| `calendar` a ostatné `custom/*` | Až keď príde na rad ich komponent |

## Na rozhodnutie
`destructive-foreground` je `#fef2f2` a na červenej má v light kontrast 4,41 (treba 4,5). Čistá biela má 4,83, v dark 6,22. Schválená je biela.
