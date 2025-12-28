import { Course } from '@/types';
import { mockCourses } from './courses';

/**
 * すべてのコースを取得する
 * @returns コース配列
 */
export async function getCourses(): Promise<Course[]> {
  // モックデータから取得
  // 将来的にデータベースから取得するように変更
  return mockCourses;
}

