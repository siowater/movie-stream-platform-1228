'use client';

import { useState, useEffect } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { Course, Lesson } from '@/types';
import VideoPlayer from '@/components/ui/VideoPlayer';
import SectionAccordion from '@/components/ui/SectionAccordion';
import { getNextLesson } from '@/lib/data/getNextLesson';

interface CoursePlayerProps {
  course: Course;
}

export default function CoursePlayer({ course }: CoursePlayerProps) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const lessonParam = searchParams.get('lesson');

  // 最初のレッスンIDを取得
  const getFirstLessonId = (): string | null => {
    const sortedSections = [...course.sections].sort((a, b) => a.order - b.order);
    const firstSection = sortedSections[0];
    if (firstSection && firstSection.lessons.length > 0) {
      const sortedLessons = [...firstSection.lessons].sort((a, b) => a.order - b.order);
      return sortedLessons[0].id;
    }
    return null;
  };

  // 現在のレッスンIDを取得
  const getCurrentLessonId = (): string => {
    if (lessonParam) {
      // レッスンが存在するか確認
      for (const section of course.sections) {
        if (section.lessons.some((l) => l.id === lessonParam)) {
          return lessonParam;
        }
      }
    }
    return getFirstLessonId() || '';
  };

  const [currentLessonId, setCurrentLessonId] = useState<string>(getCurrentLessonId());
  const [expandedSections, setExpandedSections] = useState<string[]>([]);

  // 現在のレッスンを取得
  const getCurrentLesson = (): Lesson | null => {
    for (const section of course.sections) {
      const lesson = section.lessons.find((l) => l.id === currentLessonId);
      if (lesson) return lesson;
    }
    return null;
  };

  const currentLesson = getCurrentLesson();

  // 現在のレッスンが属するセクションを自動展開
  useEffect(() => {
    if (currentLessonId) {
      const currentSection = course.sections.find((s) =>
        s.lessons.some((l) => l.id === currentLessonId)
      );
      if (currentSection) {
        setExpandedSections((prev) => {
          if (!prev.includes(currentSection.id)) {
            return [...prev, currentSection.id];
          }
          return prev;
        });
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentLessonId]);

  // レッスンクリック時の処理
  const handleLessonClick = (lessonId: string) => {
    setCurrentLessonId(lessonId);
    router.replace(`/courses/${course.id}/watch?lesson=${lessonId}`, { scroll: false });
  };

  // セクション展開/折りたたみ
  const handleToggleSection = (sectionId: string) => {
    setExpandedSections((prev) =>
      prev.includes(sectionId)
        ? prev.filter((id) => id !== sectionId)
        : [...prev, sectionId]
    );
  };

  // 動画終了時の処理
  const handleVideoEnd = async () => {
    const nextLesson = await getNextLesson(currentLessonId);
    if (nextLesson) {
      handleLessonClick(nextLesson.id);
    }
  };

  if (!currentLesson) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="text-center">
          <p className="text-gray-600">レッスンが見つかりませんでした。</p>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-8">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8">
        {/* メインエリア（動画プレーヤー） */}
        <div className="lg:col-span-2 order-2 lg:order-1">
          <div className="animate-fade-in">
            <VideoPlayer
              youtubeVideoId={currentLesson.youtubeVideoId}
              onVideoEnd={handleVideoEnd}
            />
          </div>
          <div className="mt-4 sm:mt-6 animate-fade-in" style={{ animationDelay: '0.1s' }}>
            <h2 className="text-xl sm:text-2xl font-bold text-gray-900 mb-2">
              {currentLesson.title}
            </h2>
            {currentLesson.description && (
              <p className="text-sm sm:text-base text-gray-700 whitespace-pre-line leading-relaxed">
                {currentLesson.description}
              </p>
            )}
          </div>
        </div>

        {/* サイドバー（セクション一覧） */}
        <div className="lg:col-span-1 order-1 lg:order-2">
          <div className="lg:sticky lg:top-8 animate-fade-in" style={{ animationDelay: '0.2s' }}>
            <h3 className="text-base sm:text-lg font-semibold text-gray-900 mb-4">
              コース内容
            </h3>
            <div className="max-h-[600px] lg:max-h-none overflow-y-auto">
              <SectionAccordion
                sections={course.sections}
                currentLessonId={currentLessonId}
                onLessonClick={handleLessonClick}
                expandedSections={expandedSections}
                onToggleSection={handleToggleSection}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

