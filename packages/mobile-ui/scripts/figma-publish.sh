#!/bin/bash
# Publishes the Code Connect templates (src/**/*.figma.ts) to the Figma library. Only the owner runs it: say
# "publish Code Connect" and Claude Code starts it in the Terminal panel (bash packages/mobile-ui/scripts/figma-publish.sh).
# The Figma token is ALWAYS typed into a macOS window. It is never saved, printed or read from the terminal, where a
# designer would type blind and not know whether anything happens.
# Steps: token window → dry run → confirm window → publish. Done when it prints "✅ Hotovo."
set -o pipefail
cd "$(dirname "$0")/.." || exit 1

if ! command -v osascript >/dev/null 2>&1; then
  echo "❌ Tento skript potrebuje macOS (okno na zadanie tokenu)."
  exit 1
fi

echo "Otváram okno na zadanie Figma tokenu…"
echo "Ak ho nevidíš, môže byť schované za inými oknami (skús Cmd+Tab)."
TOKEN=$(osascript -e 'tell me to activate' -e 'text returned of (display dialog "Vlož Figma token (Cmd+V).\n\nFigma → Settings → Security → Personal access tokens, rozsahy Code Connect: Write a File content: Read." default answer "" with hidden answer buttons {"Zrušiť", "OK"} default button "OK" cancel button "Zrušiť" with title "Figma Code Connect")') || { echo "Zrušené, nič sa nezverejnilo."; exit 1; }
TOKEN=$(printf %s "$TOKEN" | tr -d '[:space:]')
if [ -z "$TOKEN" ]; then echo "❌ Token je prázdny. Spusti skript znova."; exit 1; fi
export FIGMA_ACCESS_TOKEN="$TOKEN"
unset TOKEN
echo "Token načítaný (${#FIGMA_ACCESS_TOKEN} znakov)."

echo "1/2 Skúšobný beh (nič sa nezverejní)…"
if ! npx figma connect publish --dry-run --skip-update-check 2>&1 | tail -n 6; then
  echo "❌ Skúšobný beh zlyhal, pozri chybu vyššie."
  exit 1
fi

echo "Otváram okno na potvrdenie (môže byť za inými oknami)…"
osascript -e 'tell me to activate' -e 'display dialog "Skúšobný beh prešiel. Zverejniť šablóny Code Connect vo Figme?" buttons {"Nie", "Zverejniť"} default button "Zverejniť" cancel button "Nie" with title "Figma Code Connect"' >/dev/null || { echo "Nezverejnené."; exit 0; }

echo "2/2 Zverejňujem…"
if npx figma connect publish --skip-update-check 2>&1 | tail -n 15; then
  echo "✅ Hotovo."
else
  echo "❌ Zverejnenie zlyhalo, pozri chybu vyššie."
  exit 1
fi
