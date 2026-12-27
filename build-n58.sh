#!/usr/bin/env bash
# One-step build of the image for the Carlinkit T2C (hardware 1508, Neoway N58 modem):
# downloads Carlinkit's official update from Carlinkit's server, checks it, applies this fork's
# changes and writes build/T2C-1508-N58-<version>.img. Nothing is sent to the adapter.
#
#   ./build-n58.sh                 download the official update and build
#   ./build-n58.sh official.img    use an official update you already have (same checksum required)
#
# Needs: python3, curl, rsync, xxd and the squashfs tools
#   macOS: brew install squashfs    Debian/Ubuntu: apt install python3 curl rsync squashfs-tools xxd
set -euo pipefail
cd "$(dirname "$0")"
VERSION=26122704
BASE_VERSION=26110612
BASE_URL=https://cpbox.oss-cn-shenzhen.aliyuncs.com/1508/update.img
BASE_SHA=ff1b565ad8c6de74c5e52b3fd34d64b40cca6773153b815981eaab639cb9ffe5
OUT="build/T2C-1508-N58-$VERSION.img"

for c in python3 curl rsync unsquashfs mksquashfs xxd; do
  command -v "$c" >/dev/null || { echo "missing: $c (macOS: brew install squashfs; Debian/Ubuntu: apt install python3 curl rsync squashfs-tools xxd)" >&2; exit 1; }
done
sha() { python3 -c 'import hashlib,sys; print(hashlib.sha256(open(sys.argv[1],"rb").read()).hexdigest())' "$1"; }

BASE="${1:-official-$BASE_VERSION.img}"
if [ ! -f "$BASE" ]; then
  [ $# -eq 0 ] || { echo "not found: $BASE" >&2; exit 1; }
  echo "== download official update $BASE_VERSION from Carlinkit"
  curl -fL --retry 2 -o "$BASE.part" "$BASE_URL"
  mv "$BASE.part" "$BASE"
fi
if [ "$(sha "$BASE")" != "$BASE_SHA" ]; then
  echo "STOP: $BASE is not the official update $BASE_VERSION this fork was made for." >&2
  echo "Carlinkit may have released a newer one. Nothing was built. Delete the file to download again." >&2
  exit 1
fi
echo "== official update $BASE_VERSION: checksum ok"

T2C_SQFS_BLOCK=262144 T2C_VERSION=$VERSION T2C_NO_T2CD=1 T2C_NO_T2CUI=1 tools/build.sh "$BASE" "$OUT"
echo
echo "Image ready: $OUT"
echo "SHA-256:     $(sha "$OUT")"
echo "Next: README.md, step 3 (keep the adapter powered for five minutes)."
