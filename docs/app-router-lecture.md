# 講義 1：App Router の基本

レクチャー 6（日本語フォントと layout.tsx）・7（ルートグループ）・22（メタデータ）の前に読む講義です。Next.js の「どのファイルに何を書くと、どう表示されるか」を、土台から積み上げます。

| 章 | 内容 |
| --- | --- |
| 1 | おさらい：Next.js は React に何を足したものか |
| 2 | 目的：PostWriter の画面と、App Router の関係 |
| 3 | 形：特別なファイル名の一覧 |
| 4 | layout と page：外枠と中身 |
| 5 | ルートグループ：URL を変えずにフォルダを分ける |
| 6 | Server Component と Client Component |
| 7 | メタデータ：`<title>` と `<meta>` |
| 8 | フォント：next/font のしくみ（レクチャー 6） |
| 9 | 型の付け方 |
| 10 | 講座の動画とのちがい |
| 11 | 練習問題（3 つ） |
| 12 | よくあるまちがい |

---

## 1. おさらい：Next.js は React に何を足したものか

1 つ目のポートフォリオ（notion-clone）は **Vite＋React** でした。React は「画面の部品を作る道具」なので、ページの切り替え（ルーティング）やサーバーの処理は、別の道具（React Router、Express）で足していました。

**Next.js は、React に「ページの仕組み」と「サーバー」をまとめて足したもの**です。

| やりたいこと | notion-clone（Vite＋React） | PostWriter（Next.js） |
| --- | --- | --- |
| URL ごとにページを分ける | React Router で `<Route path="/notes" …>` を書く | **フォルダを作るだけ**（`app/notes/page.tsx` → `/notes`） |
| 画面を作る | ブラウザで React が組み立てる | 基本は**サーバーで HTML を組み立てて**送る |
| API を作る | 別のリポジトリ（Express） | 同じプロジェクトの `app/api/…/route.ts` |
| `<title>` を変える | 自分で工夫する | `metadata` を export するだけ |

### 用語

| 用語 | 意味 |
| --- | --- |
| **ルーティング** | URL と、表示するページを結びつけること |
| **App Router** | Next.js 13 から入った、`app/` フォルダを使うルーティングの仕組み。今の標準 |
| **Pages Router** | 昔の仕組み（`pages/` フォルダ）。taxonomy に少し残っているが、使わない |
| **セグメント** | URL を `/` で区切った 1 つ分。`/dashboard/settings` なら `dashboard` と `settings` |

> **たとえ（WordPress）**：WordPress の「テンプレート階層」（`page-about.php` があれば `/about` で使われる）に近いです。Next.js はもっと単純で、**フォルダの名前がそのまま URL** になります。

---

## 2. 目的：PostWriter の画面と、App Router の関係

PostWriter には、見た目の外枠がちがう画面が 4 種類あります。

| 画面のまとまり | URL の例 | 外枠（ヘッダーなど） |
| --- | --- | --- |
| マーケティング（トップ・ブログ） | `/`、`/blog` | 大きなヘッダーとフッター |
| 認証 | `/login`、`/register` | ヘッダーなし。フォームだけ |
| ダッシュボード | `/dashboard` | 左にサイドバー |
| エディタ | `/editor/記事のID` | 画面いっぱいのエディタ |

**「URL はシンプルなまま、外枠だけをまとまりごとに変えたい」**。これを実現するのが、4 章の layout と 5 章のルートグループです。

---

## 3. 形：特別なファイル名の一覧

`app/` の中では、**決まった名前のファイル**だけが特別な役割を持ちます。それ以外の名前（`header.tsx` など）は、ただの部品です。

| ファイル名 | 役割 | PostWriter で使うレクチャー |
| --- | --- | --- |
| `page.tsx` | **そのURLの中身**。これがあるフォルダだけが URL になる | ほぼ全部 |
| `layout.tsx` | **外枠**。中のページが変わっても、そのまま残る | 6、7、61 |
| `loading.tsx` | 読み込み中に出す画面 | 95 |
| `not-found.tsx` | 見つからないときの画面（404） | 32、78 |
| `error.tsx` | エラーのときの画面 | — |
| `route.ts` | **API**（画面ではなくデータを返す） | 73、88、94 |

### フォルダと URL の対応

```
app/
├── layout.tsx            ← 全ページの外枠（ルートレイアウト）
├── page.tsx              ← /
├── blog/
│   ├── page.tsx          ← /blog
│   └── [slug]/
│       └── page.tsx      ← /blog/何でも（動的ルート。講義 3 で扱う）
└── dashboard/
    ├── layout.tsx        ← /dashboard の下だけの外枠
    └── page.tsx          ← /dashboard
```

> **ポイント**：`page.tsx` がないフォルダは URL になりません。`app/components/` のようなフォルダを作っても、`/components` というページにはなりません。

---

## 4. layout と page：外枠と中身

### 4-1. layout は `children` で中身を受け取る

```tsx
// app/layout.tsx（ルートレイアウト）
export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="ja">
      <body>
        {children} {/* ← ここに page.tsx の中身が入る */}
      </body>
    </html>
  );
}
```

```tsx
// app/page.tsx
export default function Home() {
  return <h1>トップページ</h1>;
}
```

ブラウザに届く HTML は、次のように**組み合わさったもの**です。

```html
<html lang="ja">
  <body>
    <h1>トップページ</h1>
  </body>
</html>
```

> **たとえ（Shopify）**：`layout/theme.liquid` の `{{ content_for_layout }}` に、テンプレート（`templates/product.json` など）の中身が入るのと同じです。**`children` ＝ `content_for_layout`** と考えてください。

### 4-2. layout は入れ子になる

```
app/layout.tsx            → <html><body> {children} </body></html>
app/dashboard/layout.tsx  →   <div class="サイドバーつき"> {children} </div>
app/dashboard/page.tsx    →     <h1>ダッシュボード</h1>
```

`/dashboard` を開くと、**外側の layout から順に、内側へ包まれます**。

```html
<html><body>
  <div class="サイドバーつき">
    <h1>ダッシュボード</h1>
  </div>
</body></html>
```

### 4-3. layout の決まりごと

| 決まりごと | 理由 |
| --- | --- |
| ルートレイアウト（`app/layout.tsx`）には `<html>` と `<body>` が**必須** | ページ全体の HTML の外側を作るのは、ここだけだから |
| 内側の layout には `<html>`・`<body>` を書かない | 2 重になってしまう |
| layout は、ページを移動しても**作り直されない** | ヘッダーのメニューの開閉など、状態がそのまま残る |
| layout は「今どのページか」を props で受け取れない | 必要なときは、Client Component で `usePathname()` を使う（レクチャー 65） |

---

## 5. ルートグループ：URL を変えずにフォルダを分ける

### 5-1. 形

フォルダ名を **`( )` で囲む**と、そのフォルダは **URL に出てきません**。

| フォルダ | URL |
| --- | --- |
| `app/(shop)/cart/page.tsx` | `/cart`（`(shop)` は出ない） |
| `app/(shop)/page.tsx` | `/` |
| `app/(info)/about/page.tsx` | `/about` |

### 5-2. 何がうれしいか

**グループごとに layout を置ける**ことです。

```
app/
├── layout.tsx                ← 全ページ共通（<html><body>・フォント）
├── (shop)/
│   ├── layout.tsx            ← ショップ用の外枠（カートつきヘッダー）
│   ├── page.tsx              ← /
│   └── cart/page.tsx         ← /cart
└── (info)/
    ├── layout.tsx            ← 会社情報用の外枠（シンプルなヘッダー）
    └── about/page.tsx        ← /about
```

`/cart` はショップ用の外枠、`/about` は会社情報用の外枠で表示されます。URL には `(shop)` も `(info)` も出ません。

> **たとえ（採用サイト）**：採用サイトで「トップ・募集要項はヘッダー大」「応募フォームはヘッダーなし」と分けるとき、URL は `/entry` のままで、使う外枠だけを変えたいことがあります。ルートグループは、その「外枠の切り替え」をフォルダで行う仕組みです。

### 5-3. 決まりごと

| 決まりごと | 起きること |
| --- | --- |
| 別のグループに、**同じ URL になるページ**を作らない | `(shop)/about/page.tsx` と `(info)/about/page.tsx` は、どちらも `/about` なのでエラー |
| `page.tsx` はグループの**中か外のどちらか 1 つ** | `app/page.tsx` と `app/(shop)/page.tsx` は、どちらも `/` なのでエラー |
| フォルダ名の先頭に `_` を付けると、URL にならない | `app/_components/` は部品置き場として安全（プライベートフォルダ） |

---

## 6. Server Component と Client Component

### 6-1. 2 種類のコンポーネント

App Router では、**何も書かなければ Server Component** です。

| | Server Component（初期値） | Client Component |
| --- | --- | --- |
| 書き方 | そのまま | ファイルの 1 行目に `"use client"` |
| どこで動く | **サーバー**で HTML にしてから送る | サーバーで HTML にしたうえで、**ブラウザでも動く** |
| できること | DB やファイルを直接読む、秘密の値（API キー）を使う | `useState`・`useEffect`・`onClick`、`window` などブラウザの機能 |
| できないこと | `useState`・`onClick` などの「操作に反応する」こと | DB を直接読む、秘密の値を使う |
| ブラウザに送る JS | なし（軽い） | あり |

> **たとえ（PHP と JS）**：Server Component は **PHP**、Client Component は **JavaScript** です。PHP（WordPress のテンプレート）で記事を DB から取り出して HTML にし、メニューの開閉だけを JS で動かしますよね。Next.js では、それを**どちらも React で書き、ファイルごとに「どこで動くか」を選ぶ**イメージです。

### 6-2. どちらにするかの決め方

```
そのコンポーネントで…
  useState・useEffect・onClick・window を使う？
    ├─ はい → "use client"（Client Component）
    └─ いいえ → 何も書かない（Server Component）
```

**できるだけ Server Component のままにして、操作が必要な小さい部品だけを Client Component にする**のが基本です。

| PostWriter の部品 | どちら？ | 理由 |
| --- | --- | --- |
| ヘッダー全体（レクチャー 10） | Server | 表示するだけ |
| スマホ用メニュー（レクチャー 13） | Client | 開く・閉じるの state がある |
| features セクション（15〜18） | Server | 表示するだけ |
| ログインボタン（51） | Client | `onClick` がある |
| ダッシュボードの記事一覧（71） | Server | DB から読む |

### 6-3. 組み合わせ方の決まりごと

| 決まりごと | 例 |
| --- | --- |
| Server Component の中に、Client Component を**置ける** | ヘッダー（Server）の中に、スマホ用メニューのボタン（Client） |
| Client Component のファイルで import したものは、**全部 Client** になる | `"use client"` のファイルから import した部品も、ブラウザに送られる |
| Server から Client に渡す props は、**JSON にできる値**だけ | 文字列・数値・配列・オブジェクトは OK。関数は渡せない |

> **`console.log` はどこに出る？**：Server Component の `console.log` は **ターミナル**（`npm run dev` を動かしている画面）、Client Component の `console.log` は**ブラウザの開発者ツール**に出ます。練習 2 で確かめます。

---

## 7. メタデータ：`<title>` と `<meta>`

### 7-1. 形

`layout.tsx` か `page.tsx` で、`metadata` という名前の変数を export します。Next.js が `<head>` の中に変換してくれます。

```tsx
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "会社概要",
  description: "〇〇株式会社の会社概要です",
};
```

↓ ブラウザに届く HTML

```html
<head>
  <title>会社概要</title>
  <meta name="description" content="〇〇株式会社の会社概要です" />
</head>
```

> **たとえ（Liquid）**：`theme.liquid` の `<title>{{ page_title }}</title>` や `<meta name="description" content="{{ page_description }}">` を、Next.js では**値を export するだけ**で済ませる形です。

### 7-2. layout と page の両方に書いたら？

**内側（page に近いほう）が勝ちます**。layout で全体の初期値を決め、page で上書きします。

| 書く場所 | 役割 |
| --- | --- |
| ルートレイアウト | サイト全体の初期値（サイト名・説明・OGP 画像） |
| 各ページ | そのページだけの値 |

### 7-3. タイトルのひな形（template）

「ページ名 | サイト名」の形をそろえたいときは、ルートレイアウトで `template` を使います。

```tsx
// app/layout.tsx
export const metadata: Metadata = {
  title: {
    default: "〇〇株式会社",       // ページ側に title がないとき
    template: "%s | 〇〇株式会社", // %s にページ側の title が入る
  },
};

// app/about/page.tsx
export const metadata: Metadata = {
  title: "会社概要", // → <title>会社概要 | 〇〇株式会社</title>
};
```

### 7-4. 決まりごと

| 決まりごと | 理由 |
| --- | --- |
| `metadata` は **Server Component でだけ** export できる | `<head>` はサーバーで作るから |
| 変数名は必ず `metadata` | 名前で見つけているから |
| URL によって中身が変わるときは `generateMetadata` 関数を使う | ブログ記事ごとにタイトルを変えるとき（レクチャー 37、講義 3） |

---

## 8. フォント：next/font のしくみ（レクチャー 6）

フォントの設定は AI が担当しますが、何が起きているかだけ知っておきましょう。

```tsx
// app/layout.tsx
import { Noto_Sans_JP } from "next/font/google";

const notoSansJP = Noto_Sans_JP({
  variable: "--font-sans", // ← この CSS 変数の名前で使えるようにする
  subsets: ["latin"],
});

// <html className={notoSansJP.variable}> と書くと、
// html 要素に --font-sans: "Noto Sans JP" … が設定される
```

| 何が起きるか | うれしいこと |
| --- | --- |
| ビルドのときに Google Fonts から**ダウンロードして、自分のサイトから配る** | Google のサーバーに毎回アクセスしない。速く、プライバシーにもよい |
| `variable` の名前で **CSS 変数**になる | `globals.css` の `--font-sans` とつながり、Tailwind の `font-sans` で使える |

> **たとえ（CSS）**：`<link href="https://fonts.googleapis.com/…">` を書いて `font-family` を指定していた作業を、Next.js が自動でやってくれます。

> **初期設定で直したところ**：shadcn/ui は `--font-sans` という名前を期待していたのに、`layout.tsx` は `--font-geist-sans` という名前でした。名前を `--font-sans` にそろえたので、今は Geist が表示されています。レクチャー 6 で日本語フォントに変えます。

---

## 9. 型の付け方

| 何の型 | 書き方 | import |
| --- | --- | --- |
| layout の props | `LayoutProps<"/dashboard">`（`< >` の中はその layout の URL） | **不要**（Next.js が自動で用意する） |
| page の props | `PageProps<"/blog/[slug]">` | 不要 |
| メタデータ | `Metadata` | `import type { Metadata } from "next"` |
| 「中に入る JSX」 | `React.ReactNode` | `import type { ReactNode } from "react"`（または `React.ReactNode`） |

### layout の props は 2 通りで書ける

```tsx
// ① Next.js 16 のヘルパー（今の app/layout.tsx はこれ）
export default function Layout({ children }: LayoutProps<"/dashboard">) { … }

// ② 自分で型を書く（講座の動画はこちら）
export default function Layout({ children }: { children: React.ReactNode }) { … }
```

どちらも動きます。①は、URL がまちがっていると型エラーで教えてくれます。②は、どの版の Next.js でも同じ書き方です。**動画どおり②で書いてかまいません**。

> **ルートグループの layout の URL は？**：`app/(shop)/layout.tsx` の URL は、グループが URL に出ないので `"/"` です。

> **`LayoutProps` に赤い線が出たら**：型は `npm run dev` を動かしている間に自動で作られます。開発サーバーを動かしていないときは、`npx next typegen` で作れます。

---

## 10. 講座の動画とのちがい

| 動画（Next.js 13〜14） | 今の環境（Next.js 16） | このレクチャーで気にすること |
| --- | --- | --- |
| `{ children }: { children: React.ReactNode }` | `LayoutProps<"/">` も使える | どちらでもよい（9 章） |
| `tailwind.config.js` がある | ない。`app/globals.css` に書く | AI が担当 |
| フォントは `Inter` など | shadcn が Geist を入れている | レクチャー 6 で日本語フォントに |
| `params` はそのまま使える | **`await params`** が必要 | レクチャー 31 から（講義 3） |

---

## 11. 練習問題

`npm run dev` でアプリを開いて確かめます。**練習用のファイルは、終わったら消してください（コミットしない）**。Sourcetree の「ファイルステータス」で、練習のファイルを右クリック →「破棄」または「削除」で消せます。

### 練習 1：layout で中身を包む

1. `/practice` で「練習ページ」と表示されるページを作る
2. 同じフォルダに layout を作り、`children` を**枠線つきの `<div>`** で包む
3. `/practice/child` で「子ページ」と表示されるページも作る

| 確かめること | 期待する結果 |
| --- | --- |
| `/practice` を開く | 「練習ページ」が枠線の中に出る |
| `/practice/child` を開く | 「子ページ」も**同じ枠線の中**に出る |
| `/` を開く | 枠線は出ない |

できたら、なぜ `/` には枠線が出ないのかを、4 章の言葉で 2〜3 行で説明してください。

### 練習 2：Server と Client のちがいを見る

1. 練習 1 のページに、押すと数が 1 ずつ増えるボタンの部品を**別のファイル**で作って置く
2. まず `"use client"` を**書かずに**動かしてみる
3. エラーを読んでから、`"use client"` を足す
4. ページと、ボタンの部品の両方に `console.log("ここで動いた")` を書く

| 確かめること | 期待する結果 |
| --- | --- |
| 2 のとき | エラーになる（どんなメッセージか読む） |
| 3 のあと | ボタンを押すと数が増える |
| 4 のあと | ページのログは**ターミナル**、ボタンのログは**ブラウザ**に出る |

### 練習 3：タイトルのひな形

1. ルートレイアウトの `metadata` に、`template` を使って「〇〇 | PostWriter」の形を作る
2. 練習 1 のページに `title: "練習"` を書く

| 確かめること | 期待する結果 |
| --- | --- |
| `/practice` のブラウザのタブ | 「練習 \| PostWriter」 |
| `/` のブラウザのタブ | `default` に書いたタイトル |

練習 3 のルートレイアウトの変更は、**レクチャー 22 で正式に書くので、ここでは元に戻してください**。

練習 1〜3 ができれば、レクチャー 7（`(marketing)` のルートグループを作り、Home をその中に移す）は、**5 章の形を PostWriter に当てはめるだけ**です。

---

## 12. よくあるまちがい

| まちがい | 起きること | 直し方 |
| --- | --- | --- |
| `page.tsx` を `Page.tsx` や `index.tsx` にする | ページにならない（404） | 名前は必ず小文字の `page.tsx` |
| 内側の layout にも `<html>`・`<body>` を書く | HTML が 2 重になり、警告が出る | `<html>`・`<body>` はルートレイアウトだけ |
| layout で `{children}` を書き忘れる | どのページを開いても、中身が出ない | `{children}` を置く |
| `app/page.tsx` を残したまま `app/(marketing)/page.tsx` を作る | `/` が 2 つあるのでエラー | どちらか 1 つにする（レクチャー 7 で移す） |
| `useState`・`onClick` を使うのに `"use client"` がない | エラー（Server Component では使えない） | ファイルの **1 行目**に `"use client"` |
| 何でも `"use client"` にする | 動くが、ブラウザに送る JS が増えて重くなる | 操作が必要な小さい部品だけにする |
| `"use client"` のファイルで `metadata` を export する | エラー | metadata は Server Component（layout・page）に書く |
| `metadata` を `meta` や `metaData` という名前にする | エラーにならず、**無視される** | 変数名は必ず `metadata` |
