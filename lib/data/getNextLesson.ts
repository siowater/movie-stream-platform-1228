import { Lesson } from '@/types';
import { mockCourses } from './courses';

/**
 * 現在のレッスンIDから次のレッスンを取得する
 * @param currentLessonId 現在のレッスンID
 * @returns 次のレッスンオブジェクト、存在しない場合はnull
 */
export async function getNextLesson(currentLessonId: string): Promise<Lesson | null> {
  // 現在のレッスンを取得
  let currentLesson: Lesson | null = null;
  let currentSectionId: string | null = null;
  let currentCourseId: string | null = null;
  
  for (const course of mockCourses) {
    for (const section of course.sections) {
      const lesson = section.lessons.find(l => l.id === currentLessonId);
      if (lesson) {
        currentLesson = lesson;
        currentSectionId = section.id;
        currentCourseId = course.id;
        break;
      }
    }
    if (currentLesson) break;
  }
  
  if (!currentLesson || !currentSectionId || !currentCourseId) {
    return null;
  }
  
  // 同じセクション内の次のレッスンを検索
  const course = mockCourses.find(c => c.id === currentCourseId);
  if (!course) return null;
  
  const section = course.sections.find(s => s.id === currentSectionId);
  if (!section) return null;
  
  const sortedLessons = section.lessons.sort((a, b) => a.order - b.order);
  const currentIndex = sortedLessons.findIndex(l => l.id === currentLessonId);
  
  // 同じセクション内に次のレッスンがある場合
  if (currentIndex < sortedLessons.length - 1) {
    return sortedLessons[currentIndex + 1];
  }
  
  // 次のセクションの最初のレッスンを検索
  const sortedSections = course.sections.sort((a, b) => a.order - b.order);
  const currentSectionIndex = sortedSections.findIndex(s => s.id === currentSectionId);
  
  if (currentSectionIndex < sortedSections.length - 1) {
    const nextSection = sortedSections[currentSectionIndex + 1];
    if (nextSection.lessons.length > 0) {
      const sortedNextLessons = nextSection.lessons.sort((a, b) => a.order - b.order);
      return sortedNextLessons[0];
    }
  }
  
  // 次のレッスンが見つからない場合
  return null;
}

