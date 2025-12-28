import { Course } from '@/types';
import { mockCourses } from './courses';

/**
 * コースIDでコースを取得する
 * @param id コースID
 * @returns コースオブジェクト、見つからない場合はnull
 */
export async function getCourseById(id: string): Promise<Course | null> {
  // モックデータから検索
  const course = mockCourses.find(course => course.id === id);
  return course || null;
}

