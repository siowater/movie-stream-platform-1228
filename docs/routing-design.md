# ルーティング設計

## App Router構造

```
app/
├── layout.tsx                    # ルートレイアウト
├── page.tsx                      # トップページ (/)
├── loading.tsx                   # グローバルローディング
├── error.tsx                     # グローバルエラーページ
├── not-found.tsx                 # 404ページ
│
└── courses/
    ├── [courseId]/
    │   ├── layout.tsx            # コース詳細レイアウト（オプション）
    │   ├── page.tsx              # コース詳細ページ (/courses/[courseId])
    │   ├── loading.tsx           # コース詳細ローディング
    │   ├── error.tsx             # コース詳細エラーページ
    │   │
    │   └── watch/
    │       ├── page.tsx          # 動画視聴ページ (/courses/[courseId]/watch)
    │       ├── loading.tsx       # 動画視聴ローディング
    │       └── error.tsx          # 動画視聴エラーページ
    │
    └── loading.tsx               # コース一覧ローディング（オプション）
```

---

## ルート定義

### 1. トップページ
**パス**: `/`  
**ファイル**: `app/page.tsx`  
**種類**: Server Component

#### 機能
- コース一覧を表示
- コースカードをクリックでコース詳細ページに遷移

#### メタデータ
```typescript
export const metadata = {
  title: '動画配信プラットフォーム',
  description: 'Udemyクロン形式の動画配信プラットフォーム',
};
```

---

### 2. コース詳細ページ
**パス**: `/courses/[courseId]`  
**ファイル**: `app/courses/[courseId]/page.tsx`  
**種類**: Server Component

#### 機能
- コースIDでコース詳細を取得
- コース情報を表示
- 「コースを見る」ボタンで動画視聴ページに遷移

#### パラメータ取得
```typescript
export default async function CourseDetailPage({ 
  params 
}: { 
  params: Promise<{ courseId: string }> 
}) {
  const { courseId } = await params;
  // ...
}
```

#### 動的メタデータ
```typescript
export async function generateMetadata({ 
  params 
}: { 
  params: Promise<{ courseId: string }> 
}) {
  const { courseId } = await params;
  const course = await getCourseById(courseId);
  
  if (!course) {
    return {
      title: 'コースが見つかりません',
    };
  }
  
  return {
    title: course.title,
    description: course.description,
  };
}
```

#### エラーハンドリング
- コースが見つからない場合: `notFound()`を呼び出し
- `not-found.tsx`が表示される

---

### 3. 動画視聴ページ
**パス**: `/courses/[courseId]/watch`  
**ファイル**: `app/courses/[courseId]/watch/page.tsx`  
**種類**: Client Component (`"use client"`)

#### 機能
- コースIDでコース全体のデータを取得
- URLパラメータ（`?lesson=lesson-1-1`）からレッスンIDを取得
- YouTube動画を埋め込み再生
- セクション一覧をアコーディオンで表示
- レッスンクリックで動画を切り替え
- 動画終了時に次のレッスンに自動遷移

#### パラメータ取得
```typescript
'use client';

export default function VideoPlayerPage({ 
  params,
  searchParams 
}: { 
  params: Promise<{ courseId: string }>;
  searchParams: Promise<{ lesson?: string }>;
}) {
  // ...
}
```

#### URL構造
- デフォルト: `/courses/[courseId]/watch`（最初のレッスンを表示）
- レッスン指定: `/courses/[courseId]/watch?lesson=lesson-1-1`

#### ナビゲーション
- レッスンクリック時: `router.push()`または`router.replace()`でURLを更新
- 動画終了時: 次のレッスンIDでURLを更新

---

## レイアウト構造

### 1. ルートレイアウト (`app/layout.tsx`)
**種類**: Server Component

#### 機能
- HTMLの基本構造を定義
- グローバルスタイルを適用
- フォントを読み込む
- `Header`と`Footer`を配置

```typescript
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ja">
      <body>
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
```

---

### 2. コース詳細レイアウト（オプション）
**ファイル**: `app/courses/[courseId]/layout.tsx`  
**種類**: Server Component

#### 機能
- コース詳細ページと動画視聴ページで共通のレイアウト
- 必要に応じて実装（現時点では不要の可能性）

---

## ローディング状態

### 1. グローバルローディング (`app/loading.tsx`)
**種類**: Server Component

#### 機能
- すべてのページで共通のローディングUI
- Suspenseバウンダリで自動的に表示

---

### 2. コース詳細ローディング (`app/courses/[courseId]/loading.tsx`)
**種類**: Server Component

#### 機能
- コース詳細ページのローディングUI
- スケルトンローディングを表示

---

### 3. 動画視聴ローディング (`app/courses/[courseId]/watch/loading.tsx`)
**種類**: Server Component

#### 機能
- 動画視聴ページのローディングUI
- 動画プレーヤーのスケルトンローディングを表示

---

## エラーハンドリング

### 1. グローバルエラーページ (`app/error.tsx`)
**種類**: Client Component（自動的にClient Componentになる）

#### 機能
- 予期しないエラーが発生した場合のエラーページ
- エラー情報を表示
- リトライボタンを提供

```typescript
'use client';

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div>
      <h2>エラーが発生しました</h2>
      <button onClick={() => reset()}>再試行</button>
    </div>
  );
}
```

---

### 2. コース詳細エラーページ (`app/courses/[courseId]/error.tsx`)
**種類**: Client Component

#### 機能
- コース詳細ページでエラーが発生した場合のエラーページ
- コース取得エラーなどを処理

---

### 3. 動画視聴エラーページ (`app/courses/[courseId]/watch/error.tsx`)
**種類**: Client Component

#### 機能
- 動画視聴ページでエラーが発生した場合のエラーページ
- 動画読み込みエラーなどを処理

---

### 4. 404ページ (`app/not-found.tsx`)
**種類**: Server Component

#### 機能
- リソースが見つからない場合の404ページ
- `notFound()`関数が呼び出された場合に表示

```typescript
export default function NotFound() {
  return (
    <div>
      <h2>ページが見つかりません</h2>
      <Link href="/">トップページに戻る</Link>
    </div>
  );
}
```

---

## ナビゲーション

### Linkコンポーネントの使用
- **Next.jsの`Link`コンポーネントを使用**: クライアントサイドナビゲーション
- **プリフェッチ**: 自動的にリンク先をプリフェッチ

```typescript
import Link from 'next/link';

<Link href={`/courses/${course.id}`}>
  {course.title}
</Link>
```

### 動的ルーティング
- **動的セグメント**: `[courseId]`形式で動的ルーティング
- **パラメータ取得**: Server Componentsでは`params`プロップから取得（`async`関数として定義）

---

## URL設計

### パス構造
- `/` - トップページ（コース一覧）
- `/courses/[courseId]` - コース詳細ページ
- `/courses/[courseId]/watch` - 動画視聴ページ（デフォルトは最初のレッスン）
- `/courses/[courseId]/watch?lesson=lesson-1-1` - 特定のレッスンを視聴

### URLパラメータ
- `lesson`: レッスンID（動画視聴ページで使用）

---

## ルーティング設計の原則

1. **ファイルベースルーティング**: App Routerのファイル構造でルーティングを定義
2. **動的ルーティング**: `[id]`形式で動的セグメントを定義
3. **ネストされたレイアウト**: `layout.tsx`でレイアウトをネスト
4. **エラーハンドリング**: 各階層で`error.tsx`を配置
5. **ローディング状態**: 各階層で`loading.tsx`を配置
6. **メタデータ**: 各ページで適切なメタデータを設定

