# run.sh <ios|android> <light|dark> [Figma node ids]. Needs the app open and recv.mjs running.
P="$(cd "$(dirname "$0")" && pwd)"
plat=$1; theme=$2; shift 2
SCHEME=$(node -p "require('$P/../../app.json').expo.scheme")
rm -f "$P/out/${plat}_$theme.json"; U="$SCHEME://compare/measure?theme=$theme&n=$RANDOM"
if [ $plat = ios ]; then xcrun simctl openurl booted "$U"; else
  ADB=~/Library/Android/sdk/platform-tools/adb
  $ADB reverse tcp:8099 tcp:8099 >/dev/null
  $ADB shell "am start -a android.intent.action.VIEW -d '$U'" >/dev/null
fi
for i in $(seq 60); do [ -s "$P/out/${plat}_$theme.json" ] && break; sleep 1; done
python3 "$P/cmp.py" $plat $theme "$@"
