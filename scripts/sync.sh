#!/usr/bin/env bash
# prompts/full.md を元に、各ツール用のファイルを作り直す。
# 内容を直すときは prompts/full.md だけを編集し、このスクリプトを実行する。
set -euo pipefail

root="$(cd "$(dirname "$0")/.." && pwd)"
src="$root/prompts/full.md"
skill_dir="$root/skills/secure-dev-partner"

cp "$src" "$root/CLAUDE.md"
cp "$src" "$root/AGENTS.md"

mkdir -p "$skill_dir"
{
  cat <<'EOF'
---
name: secure-dev-partner
description: コードを書く・直す・レビューする・設計する・公開するときに毎回使う。初学者の開発をエンジニアの視点で主導し、OWASP Top 10、認証と認可、入力の検証、秘密情報の管理を適用し、必要な確認を質問する。
---

EOF
  cat "$src"
} > "$skill_dir/SKILL.md"

echo "同期しました: CLAUDE.md, AGENTS.md, skills/secure-dev-partner/SKILL.md"
