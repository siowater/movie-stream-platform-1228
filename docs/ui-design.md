# UI/UXデザイン

## デザイン方針

### 基本コンセプト
- **シンプルで使いやすい**: Udemyのような直感的なUI
- **モダンなデザイン**: 現代的で洗練された見た目
- **レスポンシブ**: モバイル、タブレット、PCすべてに対応
- **アクセシビリティ**: 誰でも使いやすい設計

---

## カラースキーム

### プライマリカラー
- **メインカラー**: `#6366f1` (Indigo-500)
- **ホバーカラー**: `#4f46e5` (Indigo-600)
- **アクティブカラー**: `#4338ca` (Indigo-700)

### セカンダリカラー
- **背景色**: `#ffffff` (White)
- **セカンド背景色**: `#f9fafb` (Gray-50)
- **ボーダー色**: `#e5e7eb` (Gray-200)

### テキストカラー
- **プライマリテキスト**: `#111827` (Gray-900)
- **セカンダリテキスト**: `#6b7280` (Gray-500)
- **リンクテキスト**: `#6366f1` (Indigo-500)

### ステータスカラー
- **成功**: `#10b981` (Green-500)
- **警告**: `#f59e0b` (Amber-500)
- **エラー**: `#ef4444` (Red-500)
- **情報**: `#3b82f6` (Blue-500)

---

## タイポグラフィ

### フォント
- **基本フォント**: システムフォント（`-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif`）
- **見出し**: 太字（`font-bold`）
- **本文**: 通常（`font-normal`）

### フォントサイズ
- **H1**: `text-4xl` (36px) - ページタイトル
- **H2**: `text-3xl` (30px) - セクションタイトル
- **H3**: `text-2xl` (24px) - サブセクションタイトル
- **H4**: `text-xl` (20px) - カードタイトル
- **本文**: `text-base` (16px) - 通常のテキスト
- **小さいテキスト**: `text-sm` (14px) - 補足情報

---

## レイアウト

### コンテナ幅
- **最大幅**: `max-w-7xl` (1280px)
- **パディング**: `px-4 sm:px-6 lg:px-8`（レスポンシブ）

### グリッドシステム
- **コース一覧**: 
  - モバイル: 1列
  - タブレット: 2列 (`md:grid-cols-2`)
  - PC: 3列 (`lg:grid-cols-3`)

### スペーシング
- **セクション間**: `mb-8` または `mb-12`
- **カード間**: `gap-6` または `gap-8`
- **要素間**: `space-y-4` または `space-y-6`

---

## コンポーネントデザイン

### 1. コースカード (`CourseCard`)

#### レイアウト
- カード形式（`rounded-lg shadow-md`）
- ホバー時に影を強調（`hover:shadow-lg`）
- トランジション効果（`transition-shadow`）

#### 要素
- **サムネイル**: 16:9のアスペクト比、`rounded-t-lg`
- **タイトル**: `font-bold text-lg`
- **講師名**: `text-sm text-gray-600`
- **メタ情報**: `text-xs text-gray-500`（セクション数、レッスン数）

#### スタイル例
```tsx
<div className="rounded-lg shadow-md hover:shadow-lg transition-shadow overflow-hidden">
  <Image src={thumbnailUrl} alt={title} className="w-full aspect-video object-cover" />
  <div className="p-4">
    <h3 className="font-bold text-lg mb-2">{title}</h3>
    <p className="text-sm text-gray-600 mb-2">{instructor}</p>
    <div className="text-xs text-gray-500">
      {sectionCount}セクション • {lessonCount}レッスン
    </div>
  </div>
</div>
```

---

### 2. コース詳細ページ (`CourseDetail`)

#### レイアウト
- 2カラムレイアウト（PC）
- モバイル: 1カラム

#### 要素
- **サムネイル**: 大サイズ、`rounded-lg`
- **タイトル**: `text-4xl font-bold`
- **講師名**: `text-xl text-gray-600`
- **説明**: `text-base text-gray-700`
- **セクション一覧**: プレビュー形式
- **「コースを見る」ボタン**: プライマリカラー、`rounded-lg px-6 py-3`

---

### 3. 動画視聴ページ (`CoursePlayer`)

#### レイアウト
- 2カラムレイアウト
  - **メインエリア**: 動画プレーヤー（左側、PCでは2/3幅）
  - **サイドバー**: セクション一覧（右側、PCでは1/3幅）
- モバイル: 1カラム（動画が上、セクション一覧が下）

#### 動画プレーヤー
- **アスペクト比**: 16:9を維持
- **レスポンシブ**: `w-full aspect-video`
- **背景**: `bg-black`（動画読み込み中）

#### セクションアコーディオン
- **セクション**: `border-b border-gray-200`
- **展開/折りたたみ**: スムーズなトランジション
- **アクティブレッスン**: 背景色を変更（`bg-indigo-50`）

---

### 4. ボタン

#### プライマリボタン
```tsx
<button className="bg-indigo-500 hover:bg-indigo-600 text-white font-semibold py-3 px-6 rounded-lg transition-colors">
  コースを見る
</button>
```

#### セカンダリボタン
```tsx
<button className="bg-gray-100 hover:bg-gray-200 text-gray-700 font-semibold py-2 px-4 rounded-lg transition-colors">
  キャンセル
</button>
```

---

### 5. ローディング状態

#### スケルトンローディング
- **カード**: `animate-pulse bg-gray-200`
- **テキスト**: `h-4 bg-gray-200 rounded`

#### スピナー
- **中央配置**: `flex items-center justify-center`
- **アニメーション**: `animate-spin`

---

## レスポンシブデザイン

### ブレークポイント（Tailwind CSS）
- **sm**: 640px以上（タブレット）
- **md**: 768px以上（タブレット横向き）
- **lg**: 1024px以上（PC）
- **xl**: 1280px以上（大型PC）

### モバイルファースト
- 基本スタイルはモバイル向け
- `sm:`, `md:`, `lg:`プレフィックスで段階的に拡張

---

## アニメーション

### トランジション
- **ホバー**: `transition-colors`, `transition-shadow`
- **クリック**: `active:scale-95`
- **フェードイン**: `animate-fade-in`（カスタムアニメーション）

### アコーディオン
- **展開/折りたたみ**: `transition-all duration-300`

---

## アクセシビリティ

### キーボードナビゲーション
- すべてのインタラクティブ要素はキーボードで操作可能
- フォーカスインジケーターを表示（`focus:outline-none focus:ring-2`）

### ARIA属性
- `aria-label`: アイコンボタンなどに使用
- `aria-expanded`: アコーディオンの状態を明示
- `role`: 必要に応じて設定

### コントラスト比
- テキストと背景のコントラスト比は4.5:1以上を確保

---

## デザインリソース

### アイコン
- **Heroicons**: Tailwind CSSと統合されたアイコンライブラリ（必要に応じて使用）

### 画像
- **プレースホルダー**: `placeholder.com`または`unsplash.com`を使用
- **最適化**: Next.jsの`Image`コンポーネントを使用

---

## UI/UXのベストプラクティス

1. **一貫性**: 同じ要素は同じスタイルを使用
2. **フィードバック**: ユーザーの操作に対して視覚的なフィードバックを提供
3. **エラーハンドリング**: エラー時は明確なメッセージを表示
4. **ローディング状態**: データ読み込み中はローディングUIを表示
5. **モバイル最適化**: タッチ操作に適したサイズのボタンとリンク

---

## デザインシステムの拡張

将来的に以下の要素を追加する可能性があります：
- ダークモード対応
- テーマカスタマイズ
- より高度なアニメーション
- マイクロインタラクション

