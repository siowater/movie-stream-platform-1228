import { Lesson } from '@/types';
import { mockCourses } from './courses';

/**
 * セクションIDでレッスン一覧を取得する
 * @param sectionId セクションID
 * @returns レッスン配列（順序でソート済み）
 */
export async function getLessonsBySectionId(sectionId: string): Promise<Lesson[]> {
  // モックデータから検索
  for (const course of mockCourses) {
    for (const section of course.sections) {
      if (section.id === sectionId) {
        // 順序でソート
        return section.lessons.sort((a, b) => a.order - b.order);
      }
    }
  }
  
  return [];
}

