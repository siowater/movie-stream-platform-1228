import { Section } from '@/types';
import { mockCourses } from './courses';

/**
 * コースIDでセクション一覧を取得する
 * @param courseId コースID
 * @returns セクション配列（順序でソート済み）
 */
export async function getSectionsByCourseId(courseId: string): Promise<Section[]> {
  // モックデータから検索
  const course = mockCourses.find(c => c.id === courseId);
  if (!course) {
    return [];
  }
  
  // 順序でソート
  return course.sections.sort((a, b) => a.order - b.order);
}

