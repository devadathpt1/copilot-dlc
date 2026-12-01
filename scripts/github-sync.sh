#!/usr/bin/env bash
set -euo pipefail

REPOSITORY_NAME="${GITHUB_REPOSITORY_NAME:-copilot-dlc}"
BRANCH="master"
REMOTE="origin"
COMMIT_MESSAGE="${1:-}"

PROJECT_ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
cd "$PROJECT_ROOT"

if ! gh auth status >/dev/null 2>&1; then
  echo "GitHub CLI is not authenticated. Run: gh auth login"
  exit 1
fi

if [[ ! -d .git ]]; then
  git init
fi

GITHUB_USER="$(gh api user --jq '.login')"
git branch -M "$BRANCH"

if ! git remote get-url "$REMOTE" >/dev/null 2>&1; then
  if gh repo view "$GITHUB_USER/$REPOSITORY_NAME" >/dev/null 2>&1; then
    git remote add "$REMOTE" "https://github.com/$GITHUB_USER/$REPOSITORY_NAME.git"
  else
    gh repo create "$REPOSITORY_NAME" --public --source=. --remote="$REMOTE"
  fi
fi

if [[ -n "$COMMIT_MESSAGE" ]]; then
  git add -A
  if git diff --cached --quiet; then
    echo "No staged changes to commit."
  else
    git diff --cached --stat
    git diff --cached --check
    git commit -m "$COMMIT_MESSAGE"
  fi

  git push -u "$REMOTE" "$BRANCH"
fi

echo "GitHub sync setup is ready: $GITHUB_USER/$REPOSITORY_NAME ($BRANCH)"
