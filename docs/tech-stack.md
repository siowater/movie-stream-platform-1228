# 技術スタック

## フロントエンド

### フレームワーク
- **Next.js 16.1.1**
  - App Routerを使用
  - Server Components / Client Componentsを活用
  - ファイルベースルーティング

### UIライブラリ
- **React 19.2.3**
  - UIコンポーネント構築
  - クライアントサイドのインタラクション

### スタイリング
- **Tailwind CSS 4**
  - ユーティリティファーストのCSSフレームワーク
  - レスポンシブデザイン対応
  - PostCSS統合

### 言語
- **TypeScript 5**
  - 型安全性の確保
  - 開発体験の向上

## 動画配信

### 動画プラットフォーム
- **YouTube Embed API**
  - YouTube動画の埋め込み再生
  - YouTube IFrame Player API
  - 動画の制御（再生、一時停止、シークなど）

## 開発ツール

### コード品質
- **ESLint 9**
  - コードリンティング
  - Next.js推奨設定を使用

### ビルドツール
- **Next.js Built-in Bundler**
  - Webpackベースのバンドリング
  - 最適化されたビルド

## データ管理

### データストレージ（現時点）
- **JSON / モックデータ**
  - デモ版のため、静的データを使用
  - 将来的にデータベースに移行予定

### 将来の拡張予定
- **データベース**: PostgreSQL / MySQL / MongoDB（検討中）
- **ORM**: Prisma / Drizzle（検討中）
- **認証**: NextAuth.js / Clerk（検討中）
- **決済**: Stripe / PayPal（検討中）

## デプロイ

### ホスティング（予定）
- **Vercel**（推奨）
  - Next.jsとの統合が容易
  - 自動デプロイ
  - エッジネットワーク

### その他の選択肢
- **Netlify**
- **AWS Amplify**
- **自社サーバー**

## パッケージマネージャー
- **npm**
  - 依存関係の管理

## バージョン管理
- **Git**
  - ソースコード管理

## 開発環境
- **Node.js 18+**
  - ランタイム環境
- **TypeScript**
  - 型チェック
- **VS Code / Cursor**
  - 推奨エディタ

## 今後の検討事項
- 状態管理ライブラリ（Zustand / Jotai / Redux Toolkit）
- フォーム管理（React Hook Form / Formik）
- データフェッチング（React Query / SWR）
- テストフレームワーク（Jest / Vitest / Playwright）
- アニメーションライブラリ（Framer Motion）

