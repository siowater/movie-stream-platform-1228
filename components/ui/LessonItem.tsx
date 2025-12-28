'use client';

import { Lesson } from '@/types';

interface LessonItemProps {
  lesson: Lesson;
  isActive: boolean;
  onClick: () => void;
}

export default function LessonItem({ lesson, isActive, onClick }: LessonItemProps) {
  const formatDuration = (seconds?: number) => {
    if (!seconds) return '';
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    return `${minutes}:${remainingSeconds.toString().padStart(2, '0')}`;
  };

  return (
    <button
      onClick={onClick}
      className={`w-full text-left p-3 rounded-lg transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-1 ${
        isActive
          ? 'bg-indigo-50 text-indigo-700 border-l-4 border-indigo-500 shadow-sm'
          : 'hover:bg-gray-50 text-gray-700 hover:shadow-sm'
      }`}
    >
      <div className="flex items-center justify-between">
        <span className="font-medium text-sm">{lesson.title}</span>
        {lesson.duration && (
          <span className={`text-xs ml-2 ${
            isActive ? 'text-indigo-600' : 'text-gray-500'
          }`}>
            {formatDuration(lesson.duration)}
          </span>
        )}
      </div>
    </button>
  );
}

