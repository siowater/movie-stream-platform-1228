import { Lesson } from '@/types';
import { mockCourses } from './courses';

/**
 * レッスンIDでレッスンを取得する
 * @param id レッスンID
 * @returns レッスンオブジェクト、見つからない場合はnull
 */
export async function getLessonById(id: string): Promise<Lesson | null> {
  // モックデータから検索
  for (const course of mockCourses) {
    for (const section of course.sections) {
      const lesson = section.lessons.find(l => l.id === id);
      if (lesson) {
        return lesson;
      }
    }
  }
  
  return null;
}

