# Fake Filler Lite

フォームにリアルなダミーデータを自動入力するChrome拡張機能。開発・テスト用。

## インストール方法（開発者モード）

1. Chromeで `chrome://extensions/` を開く
2. 右上の **「デベロッパーモード」** をONにする
3. **「パッケージ化されていない拡張機能を読み込む」** をクリック
4. `fake_filler/` フォルダを選択
5. ツールバーに青い「F」アイコンが表示されればインストール完了

### コードを変更した場合

`chrome://extensions/` で Fake Filler Lite の **リロードボタン（丸い矢印）** をクリックすると変更が反映される。

## 使い方

### 全入力を一括で埋める

以下のいずれかの方法で、ページ上の全フォーム入力欄にダミーデータが入る。

- **キーボードショートカット**: `Ctrl+Shift+F`（Mac: `Cmd+Shift+F`）
- **ツールバーアイコン**: 青い「F」アイコンをクリック
- **右クリックメニュー**: ページ上で右クリック →「Fill all inputs on page」

### 特定のフォームだけ埋める

入力欄の上で右クリック →「**Fill this form**」

そのフォーム（`<form>`タグ）内の入力欄だけが埋まる。

### 1つの入力欄だけ埋める

入力欄の上で右クリック →「**Fill this input**」

右クリックした入力欄だけにデータが入る。

## 対応するフィールド

| フィールドタイプ | 生成されるデータ |
|---|---|
| text | ランダムな単語 |
| email | ランダムなメールアドレス |
| password | 設定で指定したパスワード（デフォルト: `Pa$$w0rd!`） |
| tel / phone | (XXX) XXX-XXXX 形式の電話番号 |
| number / range | min〜max の範囲内の数値 |
| date / datetime-local | ランダムな日付 |
| url | https://www.xxxxx.com 形式のURL |
| color | ランダムな色（#RRGGBB） |
| select | プレースホルダー以外からランダム選択 |
| checkbox | ランダムにON/OFF |
| radio | 同グループ内からランダム選択 |
| textarea | ランダムな文章（複数文） |
| contenteditable | ランダムな文章 |

### スマート検出

フィールドの `name`、`id`、`placeholder`、`label`、`aria-label` 属性を分析し、適切なデータを自動判定する。

- `first_name` → 名前（例: "James"）
- `last_name` → 苗字（例: "Smith"）
- `email` → メールアドレス
- `phone` / `tel` → 電話番号
- `address` → 住所
- `city` → 都市名
- `zip` / `postal` → 郵便番号
- `company` / `organization` → 会社名
- `username` → ユーザー名
- `message` / `comment` / `bio` → 複数文の文章

### 確認フィールド

`confirm_password`、`repeat_email` などの確認用フィールドには、直前に生成した同じ値が自動的に入る。

## 設定

ツールバーのアイコンを右クリック →「**オプション**」、または `chrome://extensions/` から「詳細」→「拡張機能のオプション」で設定画面を開ける。

| 設定項目 | 説明 | デフォルト |
|---|---|---|
| Ignored Fields | 無視するフィールド（カンマ区切り） | `captcha,search,otp,2fa` |
| Confirmation Field Patterns | 確認フィールドのパターン | `confirm,repeat,retype,re-enter,verify` |
| Ignore hidden fields | 非表示フィールドを無視 | ON |
| Ignore fields with content | 既に値があるフィールドを無視 | OFF |
| Default Password | パスワードフィールドに入る値 | `Pa$$w0rd!` |
| Max Text Length | テキストフィールドの最大文字数 | `20` |

## キーボードショートカットの変更

`chrome://extensions/shortcuts` でショートカットキーをカスタマイズできる。

## 技術仕様

- Manifest V3
- バニラJS（ビルドステップ不要、外部依存なし）
- React / Vue / Angular のフォームにも対応（native value setter + イベントディスパッチ）
- iframe内のフォームにも対応（`all_frames: true`）
