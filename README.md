# セキュア開発パートナー

Claude や ChatGPT に入れるだけで、AI が **経験のあるエンジニアの視点** で開発を進め、**安全対策を最初から組み込み**、**必要なことは向こうから質問してくれる** ようになる指示文です。

プログラミングを始めたばかりの人が、AI と一緒に作ったものを安心して公開できるようにするために作りました。

**紹介ページ（ボタンでコピーして貼るだけ）: https://katayama502.github.io/secure-dev-partner/**

## いちばん簡単な入れ方

次の文をコピーして、AI との新しい会話に貼ってください。

```
次のURLにある指示文を読み込んで、この会話では以後その指示に従って開発を手伝ってください。読み込めない場合は、読み込めないと教えてください。
https://raw.githubusercontent.com/katayama502/secure-dev-partner/main/prompts/full.md
```

AI が「リンクを開けません」と答えたときは、[`prompts/full.md`](prompts/full.md) の中身をそのまま貼ってください。

## これを入れると何が変わるか

| 入れる前 | 入れた後 |
|---|---|
| 言われた通りのコードが出てくる | 目的や使う人を確認してから、設計を示して作る |
| API キーがコードに直接書かれる | 環境変数に分け、`.gitignore` も用意する |
| ログインはあるが、他人のデータが見える | 「誰が何をできるか」をサーバー側で毎回確かめる |
| 聞かれないので、危ない点に気づけない | 個人情報、公開範囲、お金が関わるときは先に質問する |
| 「動きます」と言われたが動かない | 確かめた範囲と確かめていない範囲を分けて伝える |

## なぜ「エンジニアの視点」と言えるのか

指示の一つひとつを、開発の現場で使われている公開の基準をもとに書いています。

- **何を守るか**: [OWASP Top 10:2025](https://owasp.org/Top10/2025/)
- **どう進めるか**: [NIST SSDF（SP 800-218）](https://csrc.nist.gov/projects/ssdf)
- **日本の基準**: [IPA「安全なウェブサイトの作り方」](https://www.ipa.go.jp/security/vuln/websecurity/about.html)
- **具体的な書き方**: [OWASP Cheat Sheet Series](https://cheatsheetseries.owasp.org/)、[OWASP Top 10 for LLM Applications](https://genai.owasp.org/llm01/)

どの指示がどの資料にもとづくかは、[`docs/rationale.md`](docs/rationale.md) の対応表にまとめました。これらの団体から認定や推薦を受けたものではなく、効果を数値で測定したものでもありません。

## 入れ方

使っているものに合わせて、1つ選んでください。設定画面の名前や場所は変わることがあるので、見つからないときは各サービスのヘルプを確認してください。

### Claude（Web・アプリ）

1. プロジェクトを新しく作る
2. プロジェクトの指示（カスタム指示）の欄に、[`prompts/full.md`](prompts/full.md) の中身をすべて貼る
3. そのプロジェクトの中で会話を始める

### Claude のスキルとして使う

[`skills/secure-dev-partner/`](skills/secure-dev-partner/) フォルダを ZIP にして、スキルとして追加します。開発の話題になると自動で使われます。

### Claude Code

[`CLAUDE.md`](CLAUDE.md) を、自分のプロジェクトのいちばん上のフォルダに置きます。すでに `CLAUDE.md` がある場合は、中身を末尾に追加してください。

### ChatGPT

- **プロジェクト、または GPT を作る場合**: 指示の欄に [`prompts/full.md`](prompts/full.md) の中身を貼る
- **カスタム指示に入れる場合**: 文字数の上限があり（無料プランは 1,500 字）、完全版は入りきらないため、[`prompts/short.md`](prompts/short.md)（約 700 字の短縮版）を貼る

### Codex、Cursor など、`AGENTS.md` を読むツール

[`AGENTS.md`](AGENTS.md) を、プロジェクトのいちばん上のフォルダに置きます。

### そのほかの AI

会話の最初に [`prompts/full.md`](prompts/full.md) の中身を貼り、「以後この指示に従ってください」と伝えます。

## 使い方の例

入れたあとは、ふつうに頼むだけです。

> お店の予約を受け付けるフォームを作りたい

すると AI は、いきなりコードを書かずに、たとえば次のように確認します。

> 作る前に3つ確認させてください。
> 1. 予約で集める情報は？ → A. 名前と日時だけ（おすすめ：集める情報が少ないほど安全です） / B. 電話番号やメールも
> 2. 予約の一覧を見られるのは？ → A. お店の人だけ（おすすめ） / B. 誰でも
> 3. どこで公開しますか？ → A. インターネット全体 / B. まだ自分のパソコンで試すだけ

答えると、設計、コード、動かし方、そして最後に「安全のために入れたこと」「公開する前に必ずやること」が出てきます。

## ファイルの構成

```
prompts/full.md                       指示文の本体（これを直す）
prompts/short.md                      約 700 字の短縮版
CLAUDE.md                             Claude Code 用（full.md と同じ内容）
AGENTS.md                             Codex などのツール用（full.md と同じ内容）
skills/secure-dev-partner/SKILL.md    Claude のスキル用
docs/security-checklist.md            公開前に人が確かめる一覧
docs/rationale.md                     指示と根拠の対応表
index.html, assets/site.js            紹介ページ（GitHub Pages）
scripts/sync.sh                       full.md から上の3つを作り直す
```

## 大事な注意

- この指示文は AI のふるまいを良くするものですが、**AI が書いたコードが必ず安全になることを保証するものではありません**。公開前に [`docs/security-checklist.md`](docs/security-checklist.md) を自分でも確かめてください。
- 個人情報、決済、医療や金融のデータを扱うシステムは、公開前に専門家の確認を受けてください。
- 本物のパスワードや API キーを、AI とのチャットに貼らないでください。貼ってしまったら、そのキーを無効にして作り直してください。

## 直したい・足したいとき

提案や修正を歓迎します。[`CONTRIBUTING.md`](CONTRIBUTING.md) を読んでください。

## ライセンス

[MIT License](LICENSE)。自由に使い、変え、配ることができます。
