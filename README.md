# 動画配信プラットフォーム

Udemyクロン形式の動画配信プラットフォームです。講師が配信する動画を学生が閲覧できるシステムです。

## 機能

- 📚 コース一覧表示
- 📖 コース詳細ページ
- 🎥 YouTube動画埋め込み再生
- 📑 セクション管理（アコーディオン）
- ▶️ 動画連続再生機能
- 📱 レスポンシブデザイン対応

## 技術スタック

- **フレームワーク**: Next.js 16.1.1
- **UIライブラリ**: React 19.2.3
- **スタイリング**: Tailwind CSS 4
- **言語**: TypeScript 5
- **動画配信**: YouTube Embed API

## セットアップ

### 必要な環境

- Node.js 18以上
- npm

### インストール

```bash
npm install
```

### 開発サーバーの起動

```bash
npm run dev
```

ブラウザで [http://localhost:3000](http://localhost:3000) を開いてください。

### ビルド

```bash
npm run build
```

### 本番環境での起動

```bash
npm start
```

## プロジェクト構造

```
movie-platform/
├── app/                    # Next.js App Router
│   ├── courses/           # コース関連ページ
│   ├── layout.tsx         # ルートレイアウト
│   └── page.tsx           # トップページ
├── components/            # Reactコンポーネント
│   ├── course/           # コース関連コンポーネント
│   ├── layout/           # レイアウトコンポーネント
│   └── ui/               # UIコンポーネント
├── lib/                   # ユーティリティ関数
│   ├── data/             # データアクセス層
│   └── utils/            # ユーティリティ関数
├── types/                 # TypeScript型定義
└── docs/                  # ドキュメント
```

## デプロイ

### Vercel

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/siowater/movie-stream-platform-1228)

1. GitHubリポジトリをVercelにインポート
2. 自動的にビルドとデプロイが実行されます

### 手動デプロイ

```bash
vercel
```

## ライセンス

MIT
