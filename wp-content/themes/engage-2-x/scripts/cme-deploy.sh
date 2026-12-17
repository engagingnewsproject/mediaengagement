#!/usr/bin/env bash
# CME theme deploy helper. No secrets — uses git remotes already configured locally.
# Recommended:
#   ./scripts/cme-deploy.sh full --tag
#
# Commands: build|dev|merge|staging|prod|full
# --tag: on staging/full, create next patch tag (e.g. 2.7.9 → 2.7.10) and push it.

set -euo pipefail

THEME_DIR="$(cd "$(dirname "$0")/.." && pwd)"
cd "$THEME_DIR"

DO_TAG=0
CMD=""

for arg in "$@"; do
  case "$arg" in
    --tag) DO_TAG=1 ;;
    -h|--help|help) CMD="help" ;;
    *)
      if [[ -n "$CMD" ]]; then
        echo "Unexpected argument: $arg" >&2
        exit 1
      fi
      CMD="$arg"
      ;;
  esac
done

usage() {
  cat <<'EOF'
Usage: ./scripts/cme-deploy.sh <command> [--tag]

Recommended full deploy:
  ./scripts/cme-deploy.sh full --tag

Commands:
  build     yarn prod
  dev       git push dev master
  merge     checkout stable && merge master
  staging   push origin + staging stable  (optional --tag)
  prod      push prod stable (asks for Kat confirm)
  full      build → dev → merge → staging → prompt → prod

--tag       Tag next patch from latest x.y.z tag and push with stable
EOF
}

next_patch_tag() {
  local latest
  latest="$(git tag --sort=-v:refname | grep -E '^[0-9]+\.[0-9]+\.[0-9]+$' | head -1 || true)"
  if [[ -z "$latest" ]]; then
    echo "No numeric tags found (expected like 2.7.9)." >&2
    exit 1
  fi
  local major minor patch
  IFS=. read -r major minor patch <<<"$latest"
  echo "${major}.${minor}.$((patch + 1))"
}

confirm() {
  local prompt="$1"
  local reply
  read -r -p "$prompt (y/N) " reply
  [[ "$reply" == "y" || "$reply" == "Y" ]]
}

cmd_build() {
  echo "==> yarn prod"
  yarn prod
}

cmd_dev() {
  echo "==> push master → dev"
  git push dev master
}

cmd_merge() {
  echo "==> merge master → stable"
  git checkout stable
  git merge master
}

cmd_tag() {
  local tag message
  tag="$(next_patch_tag)"
  message="${1:-release $tag}"
  echo "==> tag $tag"
  git tag -a "$tag" -m "$message"
}

cmd_staging() {
  if [[ "$DO_TAG" -eq 1 ]]; then
    cmd_tag
    echo "==> push origin stable --tags"
    git push origin stable --tags
  else
    echo "==> push origin stable"
    git push origin stable
  fi
  echo "==> push staging stable"
  git push staging stable
}

cmd_prod() {
  if ! confirm "Kat notified? Push to production"; then
    echo "Aborted."
    exit 1
  fi
  echo "==> push prod stable"
  git push prod stable
  echo "Done. Clear WP Engine + Cloudflare caches."
}

cmd_full() {
  cmd_build
  cmd_dev
  cmd_merge
  cmd_staging
  echo
  echo "Check staging: https://cmestaging.wpengine.com/"
  if ! confirm "Staging OK + Kat notified? Push to production"; then
    echo "Stopped before prod. Staging is updated."
    exit 0
  fi
  echo "==> push prod stable"
  git push prod stable
  echo "Done. Clear WP Engine + Cloudflare caches."
}

case "${CMD:-}" in
  build)   cmd_build ;;
  dev)     cmd_dev ;;
  merge)   cmd_merge ;;
  staging) cmd_staging ;;
  prod)    cmd_prod ;;
  full)    cmd_full ;;
  help|"") usage; [[ -n "${CMD:-}" ]] || exit 1 ;;
  *)
    echo "Unknown command: $CMD" >&2
    usage
    exit 1
    ;;
esac
