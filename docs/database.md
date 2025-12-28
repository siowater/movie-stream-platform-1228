# データベース設計

## テーブル一覧

### 1. courses（コース）
コース情報を格納するテーブル

| カラム名 | データ型 | 制約 | 説明 |
|---------|---------|------|------|
| id | VARCHAR(50) | PRIMARY KEY | コースID |
| title | VARCHAR(200) | NOT NULL | コースタイトル |
| description | TEXT | | コースの説明 |
| thumbnail_url | VARCHAR(500) | | サムネイル画像URL |
| instructor | VARCHAR(100) | NOT NULL | 講師名 |
| created_at | TIMESTAMP | NOT NULL DEFAULT CURRENT_TIMESTAMP | 作成日時 |
| updated_at | TIMESTAMP | NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP | 更新日時 |

#### インデックス
- PRIMARY KEY: `id`
- INDEX: `instructor`

---

### 2. sections（セクション）
セクション情報を格納するテーブル

| カラム名 | データ型 | 制約 | 説明 |
|---------|---------|------|------|
| id | VARCHAR(50) | PRIMARY KEY | セクションID |
| course_id | VARCHAR(50) | NOT NULL, FOREIGN KEY | 所属するコースID |
| title | VARCHAR(200) | NOT NULL | セクションタイトル |
| description | TEXT | | セクションの説明 |
| order | INT | NOT NULL | セクションの順序 |
| created_at | TIMESTAMP | NOT NULL DEFAULT CURRENT_TIMESTAMP | 作成日時 |
| updated_at | TIMESTAMP | NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP | 更新日時 |

#### インデックス
- PRIMARY KEY: `id`
- FOREIGN KEY: `course_id` → `courses.id`
- UNIQUE KEY: `(course_id, order)` （コース内での順序の一意性）

---

### 3. lessons（レッスン）
レッスン情報を格納するテーブル

| カラム名 | データ型 | 制約 | 説明 |
|---------|---------|------|------|
| id | VARCHAR(50) | PRIMARY KEY | レッスンID |
| section_id | VARCHAR(50) | NOT NULL, FOREIGN KEY | 所属するセクションID |
| title | VARCHAR(200) | NOT NULL | レッスンタイトル |
| description | TEXT | | レッスンの説明 |
| youtube_video_id | VARCHAR(20) | NOT NULL | YouTube動画ID |
| duration | INT | | 動画の長さ（秒） |
| order | INT | NOT NULL | レッスンの順序（セクション内） |
| created_at | TIMESTAMP | NOT NULL DEFAULT CURRENT_TIMESTAMP | 作成日時 |
| updated_at | TIMESTAMP | NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP | 更新日時 |

#### インデックス
- PRIMARY KEY: `id`
- FOREIGN KEY: `section_id` → `sections.id`
- UNIQUE KEY: `(section_id, order)` （セクション内での順序の一意性）
- INDEX: `youtube_video_id`

---

## ER図（概念）

```
courses (1) ────< (N) sections (1) ────< (N) lessons
```

- 1つのコースは複数のセクションを持つ（1対多）
- 1つのセクションは複数のレッスンを持つ（1対多）

---

## CRUD表

### courses（コース）

| 操作 | エンドポイント | メソッド | 説明 | 実装状況 |
|------|---------------|---------|------|---------|
| Create | `/api/courses` | POST | コースを作成 | ⏳ 未実装 |
| Read | `/api/courses` | GET | コース一覧を取得 | ⏳ 未実装 |
| Read | `/api/courses/[id]` | GET | コース詳細を取得 | ⏳ 未実装 |
| Update | `/api/courses/[id]` | PUT/PATCH | コースを更新 | ⏳ 未実装 |
| Delete | `/api/courses/[id]` | DELETE | コースを削除 | ⏳ 未実装 |

#### 備考
- デモ版では、Create/Update/Deleteは実装しない
- Read操作のみ実装予定（モックデータから取得）

---

### sections（セクション）

| 操作 | エンドポイント | メソッド | 説明 | 実装状況 |
|------|---------------|---------|------|---------|
| Create | `/api/sections` | POST | セクションを作成 | ⏳ 未実装 |
| Read | `/api/courses/[courseId]/sections` | GET | コースのセクション一覧を取得 | ⏳ 未実装 |
| Read | `/api/sections/[id]` | GET | セクション詳細を取得 | ⏳ 未実装 |
| Update | `/api/sections/[id]` | PUT/PATCH | セクションを更新 | ⏳ 未実装 |
| Delete | `/api/sections/[id]` | DELETE | セクションを削除 | ⏳ 未実装 |

#### 備考
- デモ版では、Create/Update/Deleteは実装しない
- Read操作のみ実装予定（モックデータから取得）

---

### lessons（レッスン）

| 操作 | エンドポイント | メソッド | 説明 | 実装状況 |
|------|---------------|---------|------|---------|
| Create | `/api/lessons` | POST | レッスンを作成 | ⏳ 未実装 |
| Read | `/api/sections/[sectionId]/lessons` | GET | セクションのレッスン一覧を取得 | ⏳ 未実装 |
| Read | `/api/lessons/[id]` | GET | レッスン詳細を取得 | ⏳ 未実装 |
| Update | `/api/lessons/[id]` | PUT/PATCH | レッスンを更新 | ⏳ 未実装 |
| Delete | `/api/lessons/[id]` | DELETE | レッスンを削除 | ⏳ 未実装 |

#### 備考
- デモ版では、Create/Update/Deleteは実装しない
- Read操作のみ実装予定（モックデータから取得）

---

## データモデル（現時点）

### 現時点の実装方針
- **データベース**: 使用しない（デモ版のため）
- **データストレージ**: JSONファイルまたはTypeScriptの定数として管理
- **データ構造**: 上記のテーブル設計に準拠したオブジェクト構造

### モックデータ構造例

```typescript
interface Course {
  id: string;
  title: string;
  description: string;
  thumbnailUrl: string;
  instructor: string;
  sections: Section[];
}

interface Section {
  id: string;
  courseId: string;
  title: string;
  description?: string;
  order: number;
  lessons: Lesson[];
}

interface Lesson {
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

## 将来の拡張予定

### 追加予定のテーブル

#### users（ユーザー）
- ユーザー認証機能実装時に追加

#### user_progress（ユーザー進捗）
- 進捗管理機能実装時に追加
- ユーザーがどのレッスンまで視聴したかを記録

#### enrollments（受講登録）
- 決済機能実装時に追加
- ユーザーとコースの紐付け

#### payments（決済）
- 決済機能実装時に追加
- 決済履歴を記録

---

## 備考
- 現時点ではデータベースを使用しないため、この設計は将来の実装に向けた参考資料
- モックデータは上記のテーブル設計に準拠した構造で作成する
- データベースを導入する際は、この設計を基にスキーマを作成する

