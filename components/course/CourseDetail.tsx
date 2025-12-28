import Link from 'next/link';
import Image from 'next/image';
import { Course } from '@/types';

interface CourseDetailProps {
  course: Course;
}

export default function CourseDetail({ course }: CourseDetailProps) {
  const sectionCount = course.sections.length;
  const lessonCount = course.sections.reduce(
    (total, section) => total + section.lessons.length,
    0
  );

  // 最初のレッスンIDを取得
  const firstLessonId = course.sections[0]?.lessons[0]?.id;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* コースヘッダー */}
      <div className="mb-8 animate-fade-in">
        <div className="relative w-full h-48 sm:h-64 md:h-96 rounded-lg overflow-hidden mb-6 shadow-lg">
          <Image
            src={course.thumbnailUrl}
            alt={course.title}
            fill
            className="object-cover"
            sizes="100vw"
            priority
          />
        </div>
        <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-2">{course.title}</h1>
        <p className="text-lg sm:text-xl text-gray-600 mb-4">講師: {course.instructor}</p>
        <div className="flex flex-wrap items-center gap-4 text-sm text-gray-500 mb-6">
          <span>{sectionCount}セクション</span>
          <span className="hidden sm:inline">•</span>
          <span>{lessonCount}レッスン</span>
        </div>
        <Link
          href={`/courses/${course.id}/watch${firstLessonId ? `?lesson=${firstLessonId}` : ''}`}
          className="inline-block bg-indigo-500 hover:bg-indigo-600 text-white font-semibold py-3 px-6 rounded-lg transition-all duration-200 hover:shadow-lg transform hover:scale-105"
        >
          コースを見る
        </Link>
      </div>

      {/* コース説明 */}
      <div className="mb-8 animate-fade-in" style={{ animationDelay: '0.1s' }}>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">コースについて</h2>
        <p className="text-gray-700 whitespace-pre-line leading-relaxed">{course.description}</p>
      </div>

      {/* セクション一覧（プレビュー） */}
      <div className="mb-8 animate-fade-in" style={{ animationDelay: '0.2s' }}>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">コース内容</h2>
        <div className="space-y-4">
          {course.sections.map((section, index) => (
            <div
              key={section.id}
              className="border border-gray-200 rounded-lg p-4 hover:border-indigo-300 hover:shadow-md transition-all duration-200"
              style={{ animationDelay: `${0.3 + index * 0.1}s` }}
            >
              <h3 className="font-semibold text-lg text-gray-900 mb-2">
                {section.title}
              </h3>
              {section.description && (
                <p className="text-sm text-gray-600 mb-2">{section.description}</p>
              )}
              <p className="text-sm text-gray-500">
                {section.lessons.length}レッスン
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

