#!/bin/sh
# Assemble the public deployment artifact from deploy/public-allowlist.txt into dist/.
# Usage (from the repository root): sh deploy/assemble-public.sh
# Fails if an allowlisted path is missing, is not a regular file, or lies in a forbidden area,
# and verifies that dist/ contains exactly the allowlisted files.
set -eu
OUT=dist
LIST=deploy/public-allowlist.txt
FORBIDDEN='^(archive|design|docs|build|deploy|dist|\.github|\.git)(/|$)'

rm -rf "$OUT"
mkdir -p "$OUT"
expected=$(mktemp)
grep -v '^[[:space:]]*#' "$LIST" | sed '/^[[:space:]]*$/d' | while IFS= read -r p; do
  case "$p" in /*|*..*|*'*'*|*'?'*) echo "invalid path: $p" >&2; exit 1;; esac
  if printf '%s\n' "$p" | grep -Eq "$FORBIDDEN"; then echo "forbidden path in allowlist: $p" >&2; exit 1; fi
  [ -f "$p" ] && [ ! -L "$p" ] || { echo "missing or not a regular file: $p" >&2; exit 1; }
  mkdir -p "$OUT/$(dirname "$p")"
  cp "$p" "$OUT/$p"
  echo "$p" >> "$expected"
done
actual=$(mktemp)
(cd "$OUT" && find . -type f | sed 's|^\./||' | sort) > "$actual"
sort -o "$expected" "$expected"
diff -u "$expected" "$actual"
if grep -Eq "$FORBIDDEN" "$actual"; then echo "forbidden content in $OUT" >&2; exit 1; fi
echo "public artifact assembled in $OUT/:"
cat "$actual"
rm -f "$expected" "$actual"
