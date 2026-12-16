#!/bin/sh
# Runs a command with the Android and iOS build tools on the path, so nothing has to be set up in the shell.
# Values that are already set win.
export LANG="${LANG:-en_US.UTF-8}"
export ANDROID_HOME="${ANDROID_HOME:-$HOME/Library/Android/sdk}"
export JAVA_HOME="${JAVA_HOME:-/Applications/Android Studio.app/Contents/jbr/Contents/Home}"
# CocoaPods installed for this project without admin rights.
if ! command -v pod >/dev/null 2>&1 && [ -x "$HOME/.gem/vl-mobile-kit/bin/pod" ]; then
  export GEM_HOME="$HOME/.gem/vl-mobile-kit"
  export PATH="$GEM_HOME/bin:$PATH"
fi
export PATH="$ANDROID_HOME/platform-tools:$ANDROID_HOME/emulator:$PATH"
exec "$@"
