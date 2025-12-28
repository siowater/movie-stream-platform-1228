# コンポーネント設計

## コンポーネント階層構造

```
app/
├── layout.tsx (Root Layout)
├── page.tsx (Home Page)
├── courses/
│   ├── [courseId]/
│   │   ├── page.tsx (Course Detail Page)
│   │   └── watch/
│   │       └── page.tsx (Video Player Page)
│   └── loading.tsx
└── error.tsx

components/
├── ui/
│   ├── CourseCard.tsx
│   ├── SectionAccordion.tsx
│   ├── LessonItem.tsx
│   └── VideoPlayer.tsx
├── layout/
│   ├── Header.tsx
│   └── Footer.tsx
└── course/
    ├── CourseList.tsx
    ├── CourseDetail.tsx
    └── CoursePlayer.tsx

lib/
├── data/
│   ├── courses.ts (モックデータ)
│   ├── getCourses.ts
│   ├── getCourseById.ts
│   ├── getSectionsByCourseId.ts
│   ├── getLessonsBySectionId.ts
│   └── getLessonById.ts
└── utils/
    └── youtube.ts (YouTube関連ユーティリティ)

types/
├── course.ts
├── section.ts
└── lesson.ts
```

---

## ページコンポーネント

### 1. Home Page (`app/page.tsx`)
**種類**: Server Component  
**責務**: コース一覧を表示するトップページ

#### 実装内容
- `getCourses()`を呼び出してコース一覧を取得
- `CourseList`コンポーネントにデータを渡す
- メタデータを設定

#### 依存コンポーネント
- `CourseList`
- `Header`
- `Footer`

---

### 2. Course Detail Page (`app/courses/[courseId]/page.tsx`)
**種類**: Server Component  
**責務**: コースの詳細情報を表示

#### 実装内容
- `params`から`courseId`を取得
- `getCourseById(courseId)`を呼び出してコース詳細を取得
- `CourseDetail`コンポーネントにデータを渡す
- 404エラーハンドリング
- 動的メタデータを生成

#### 依存コンポーネント
- `CourseDetail`
- `Header`
- `Footer`

---

### 3. Video Player Page (`app/courses/[courseId]/watch/page.tsx`)
**種類**: Client Component (`"use client"`)  
**責務**: 動画を視聴するページ

#### 実装内容
- `params`から`courseId`を取得
- URLパラメータから`lessonId`を取得（デフォルトは最初のレッスン）
- `getCourseById(courseId)`を呼び出してコース全体のデータを取得
- `CoursePlayer`コンポーネントにデータを渡す
- YouTube動画の埋め込みと制御

#### 依存コンポーネント
- `CoursePlayer`
- `VideoPlayer`
- `SectionAccordion`
- `LessonItem`

---

## UIコンポーネント

### 1. CourseCard (`components/ui/CourseCard.tsx`)
**種類**: Server Component（デフォルト）  
**責務**: コースカードの表示

#### Props
```typescript
interface CourseCardProps {
  course: {
    id: string;
    title: string;
    thumbnailUrl: string;
    instructor: string;
    sectionCount: number;
    lessonCount: number;
  };
}
```

#### 実装内容
- コースサムネイル画像を表示
- コースタイトル、講師名を表示
- セクション数、レッスン数を表示
- クリックでコース詳細ページに遷移（`Link`コンポーネント）

---

### 2. CourseList (`components/course/CourseList.tsx`)
**種類**: Server Component  
**責務**: コース一覧の表示

#### Props
```typescript
interface CourseListProps {
  courses: Course[];
}
```

#### 実装内容
- `CourseCard`コンポーネントをグリッドレイアウトで表示
- レスポンシブデザイン（モバイル: 1列、タブレット: 2列、PC: 3列）

---

### 3. CourseDetail (`components/course/CourseDetail.tsx`)
**種類**: Server Component  
**責務**: コース詳細情報の表示

#### Props
```typescript
interface CourseDetailProps {
  course: Course;
}
```

#### 実装内容
- コースサムネイル（大）を表示
- コースタイトル、講師名、説明を表示
- セクション一覧（プレビュー）を表示
- 「コースを見る」ボタンを表示（`Link`コンポーネント）

---

### 4. CoursePlayer (`components/course/CoursePlayer.tsx`)
**種類**: Client Component (`"use client"`)  
**責務**: 動画視聴ページのメインコンポーネント

#### Props
```typescript
interface CoursePlayerProps {
  course: Course;
  initialLessonId?: string;
}
```

#### State管理
- `currentLessonId`: 現在視聴中のレッスンID
- `expandedSections`: 展開されているセクションIDの配列

#### 実装内容
- `VideoPlayer`コンポーネントに現在のレッスンを渡す
- `SectionAccordion`コンポーネントにセクション一覧を渡す
- レッスンクリック時の処理（URL更新と動画切り替え）
- 動画終了時の自動遷移処理

---

### 5. VideoPlayer (`components/ui/VideoPlayer.tsx`)
**種類**: Client Component (`"use client"`)  
**責務**: YouTube動画の埋め込みと制御

#### Props
```typescript
interface VideoPlayerProps {
  youtubeVideoId: string;
  onVideoEnd?: () => void;
}
```

#### 実装内容
- YouTube IFrame Player APIを使用して動画を埋め込み
- 動画終了時のイベントハンドリング（`onVideoEnd`を呼び出し）
- レスポンシブ対応（16:9のアスペクト比を維持）

---

### 6. SectionAccordion (`components/ui/SectionAccordion.tsx`)
**種類**: Client Component (`"use client"`)  
**責務**: セクションのアコーディオン表示

#### Props
```typescript
interface SectionAccordionProps {
  sections: Section[];
  currentLessonId: string;
  onLessonClick: (lessonId: string) => void;
  expandedSections: string[];
  onToggleSection: (sectionId: string) => void;
}
```

#### 実装内容
- セクションごとにアコーディオンを表示
- 現在視聴中のレッスンが属するセクションは自動展開
- セクションクリックで展開/折りたたみ
- `LessonItem`コンポーネントを使用してレッスン一覧を表示

---

### 7. LessonItem (`components/ui/LessonItem.tsx`)
**種類**: Client Component (`"use client"`)  
**責務**: レッスン項目の表示

#### Props
```typescript
interface LessonItemProps {
  lesson: Lesson;
  isActive: boolean;
  onClick: () => void;
}
```

#### 実装内容
- レッスンタイトルと時間を表示
- 現在視聴中のレッスンはハイライト表示
- クリックで`onClick`を呼び出し

---

### 8. Header (`components/layout/Header.tsx`)
**種類**: Server Component  
**責務**: ヘッダーの表示

#### 実装内容
- ロゴとサイトタイトル
- ナビゲーション（必要に応じて）

---

### 9. Footer (`components/layout/Footer.tsx`)
**種類**: Server Component  
**責務**: フッターの表示

#### 実装内容
- コピーライト情報
- リンク（必要に応じて）

---

## データアクセス層

### 1. getCourses (`lib/data/getCourses.ts`)
**種類**: Server Function  
**責務**: すべてのコースを取得

```typescript
export async function getCourses(): Promise<Course[]> {
  // モックデータから取得
  return courses;
}
```

---

### 2. getCourseById (`lib/data/getCourseById.ts`)
**種類**: Server Function  
**責務**: コースIDでコースを取得

```typescript
export async function getCourseById(id: string): Promise<Course | null> {
  // モックデータから検索
  return courses.find(course => course.id === id) || null;
}
```

---

### 3. getSectionsByCourseId (`lib/data/getSectionsByCourseId.ts`)
**種類**: Server Function  
**責務**: コースIDでセクション一覧を取得

```typescript
export async function getSectionsByCourseId(courseId: string): Promise<Section[]> {
  // モックデータから検索してソート
  return sections.filter(s => s.courseId === courseId)
    .sort((a, b) => a.order - b.order);
}
```

---

### 4. getLessonsBySectionId (`lib/data/getLessonsBySectionId.ts`)
**種類**: Server Function  
**責務**: セクションIDでレッスン一覧を取得

```typescript
export async function getLessonsBySectionId(sectionId: string): Promise<Lesson[]> {
  // モックデータから検索してソート
  return lessons.filter(l => l.sectionId === sectionId)
    .sort((a, b) => a.order - b.order);
}
```

---

### 5. getLessonById (`lib/data/getLessonById.ts`)
**種類**: Server Function  
**責務**: レッスンIDでレッスンを取得

```typescript
export async function getLessonById(id: string): Promise<Lesson | null> {
  // モックデータから検索
  return lessons.find(lesson => lesson.id === id) || null;
}
```

---

### 6. getNextLesson (`lib/data/getNextLesson.ts`)
**種類**: Server Function  
**責務**: 現在のレッスンIDから次のレッスンを取得

```typescript
export async function getNextLesson(currentLessonId: string): Promise<Lesson | null> {
  // 現在のレッスンを取得
  // 同じセクション内の次のレッスンを検索
  // 次のレッスンが存在しない場合、次のセクションの最初のレッスンを検索
  // 見つからない場合、nullを返却
}
```

---

## ユーティリティ

### YouTube関連 (`lib/utils/youtube.ts`)
**責務**: YouTube動画IDの検証やURL生成

```typescript
export function validateYouTubeVideoId(videoId: string): boolean {
  // YouTube動画IDの検証（11文字の英数字）
}

export function getYouTubeEmbedUrl(videoId: string): string {
  // YouTube埋め込みURLを生成
  return `https://www.youtube.com/embed/${videoId}`;
}
```

---

## 型定義

### Course (`types/course.ts`)
```typescript
export interface Course {
  id: string;
  title: string;
  description: string;
  thumbnailUrl: string;
  instructor: string;
  sections: Section[];
}
```

### Section (`types/section.ts`)
```typescript
export interface Section {
  id: string;
  courseId: string;
  title: string;
  description?: string;
  order: number;
  lessons: Lesson[];
}
```

### Lesson (`types/lesson.ts`)
```typescript
export interface Lesson {
  id: string;
  sectionId: string;
  title: string;
  description?: string;
  youtubeVideoId: string;
  duration?: number;
  order: number;
}
```

---

## コンポーネント設計の原則

1. **Server Componentsを優先**: デフォルトでServer Componentsを使用
2. **Client Componentsは必要最小限**: インタラクティブな機能が必要な場合のみ使用
3. **責務の分離**: 各コンポーネントは単一の責務を持つ
4. **再利用性**: 共通のUIコンポーネントは`components/ui`に配置
5. **型安全性**: すべてのPropsに型定義を付与
6. **パフォーマンス**: 必要に応じて`dynamic`インポートを使用

