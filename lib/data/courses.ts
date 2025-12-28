import { Course } from '@/types';

// モックデータ: コース一覧
export const mockCourses: Course[] = [
  {
    id: 'course-1',
    title: 'React完全入門コース',
    description: 'Reactの基礎から応用まで、実践的なプロジェクトを通じて学べるコースです。',
    thumbnailUrl: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=800',
    instructor: '山田太郎',
    sections: [
      {
        id: 'section-1-1',
        courseId: 'course-1',
        title: '第1章: 環境構築',
        description: 'React開発環境のセットアップ方法を学びます。',
        order: 1,
        lessons: [
          {
            id: 'lesson-1-1-1',
            sectionId: 'section-1-1',
            title: '1-1: はじめに',
            description: 'このコースの概要と学習目標について説明します。',
            youtubeVideoId: 'dQw4w9WgXcQ',
            duration: 300,
            order: 1,
          },
          {
            id: 'lesson-1-1-2',
            sectionId: 'section-1-1',
            title: '1-2: Node.jsのインストール',
            description: 'Node.jsのインストール方法を説明します。',
            youtubeVideoId: 'dQw4w9WgXcQ',
            duration: 600,
            order: 2,
          },
          {
            id: 'lesson-1-1-3',
            sectionId: 'section-1-1',
            title: '1-3: Create React Appのセットアップ',
            description: 'Create React Appを使ってプロジェクトを作成します。',
            youtubeVideoId: 'dQw4w9WgXcQ',
            duration: 900,
            order: 3,
          },
        ],
      },
      {
        id: 'section-1-2',
        courseId: 'course-1',
        title: '第2章: JSXとコンポーネント',
        description: 'JSXの書き方とコンポーネントの基本を学びます。',
        order: 2,
        lessons: [
          {
            id: 'lesson-1-2-1',
            sectionId: 'section-1-2',
            title: '2-1: JSXとは',
            description: 'JSXの基本構文を学びます。',
            youtubeVideoId: 'dQw4w9WgXcQ',
            duration: 600,
            order: 1,
          },
          {
            id: 'lesson-1-2-2',
            sectionId: 'section-1-2',
            title: '2-2: 関数コンポーネント',
            description: '関数コンポーネントの書き方を学びます。',
            youtubeVideoId: 'dQw4w9WgXcQ',
            duration: 900,
            order: 2,
          },
        ],
      },
    ],
  },
  {
    id: 'course-2',
    title: 'TypeScript基礎講座',
    description: 'TypeScriptの基本から型システムまで、しっかりと学べるコースです。',
    thumbnailUrl: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=800',
    instructor: '佐藤花子',
    sections: [
      {
        id: 'section-2-1',
        courseId: 'course-2',
        title: '第1章: TypeScript入門',
        description: 'TypeScriptの基本を学びます。',
        order: 1,
        lessons: [
          {
            id: 'lesson-2-1-1',
            sectionId: 'section-2-1',
            title: '1-1: TypeScriptとは',
            description: 'TypeScriptの概要を説明します。',
            youtubeVideoId: 'dQw4w9WgXcQ',
            duration: 600,
            order: 1,
          },
          {
            id: 'lesson-2-1-2',
            sectionId: 'section-2-1',
            title: '1-2: 型の基本',
            description: '基本的な型について学びます。',
            youtubeVideoId: 'dQw4w9WgXcQ',
            duration: 900,
            order: 2,
          },
        ],
      },
    ],
  },
  {
    id: 'course-3',
    title: 'Next.js実践ガイド',
    description: 'Next.jsを使ったモダンなWebアプリケーション開発を学びます。',
    thumbnailUrl: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=800',
    instructor: '鈴木一郎',
    sections: [
      {
        id: 'section-3-1',
        courseId: 'course-3',
        title: '第1章: Next.jsの基礎',
        description: 'Next.jsの基本機能を学びます。',
        order: 1,
        lessons: [
          {
            id: 'lesson-3-1-1',
            sectionId: 'section-3-1',
            title: '1-1: Next.jsとは',
            description: 'Next.jsの概要を説明します。',
            youtubeVideoId: 'dQw4w9WgXcQ',
            duration: 600,
            order: 1,
          },
        ],
      },
    ],
  },
];

