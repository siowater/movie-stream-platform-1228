'use client';

import { Section } from '@/types';
import LessonItem from './LessonItem';

interface SectionAccordionProps {
  sections: Section[];
  currentLessonId: string;
  onLessonClick: (lessonId: string) => void;
  expandedSections: string[];
  onToggleSection: (sectionId: string) => void;
}

export default function SectionAccordion({
  sections,
  currentLessonId,
  onLessonClick,
  expandedSections,
  onToggleSection,
}: SectionAccordionProps) {
  const sortedSections = [...sections].sort((a, b) => a.order - b.order);

  return (
    <div className="space-y-2">
      {sortedSections.map((section) => {
        const isExpanded = expandedSections.includes(section.id);
        const sortedLessons = [...section.lessons].sort((a, b) => a.order - b.order);

        return (
          <div
            key={section.id}
            className="border border-gray-200 rounded-lg overflow-hidden"
          >
            <button
              onClick={() => onToggleSection(section.id)}
              className="w-full px-4 py-3 bg-gray-50 hover:bg-gray-100 transition-colors flex items-center justify-between focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 rounded-t-lg"
            >
              <div className="text-left">
                <h3 className="font-semibold text-gray-900">{section.title}</h3>
                {section.description && (
                  <p className="text-xs text-gray-500 mt-1">{section.description}</p>
                )}
              </div>
              <svg
                className={`w-5 h-5 text-gray-500 transition-transform duration-300 ${
                  isExpanded ? 'transform rotate-180' : ''
                }`}
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M19 9l-7 7-7-7"
                />
              </svg>
            </button>
            <div
              className={`overflow-hidden transition-all duration-300 ease-in-out ${
                isExpanded ? 'max-h-[1000px] opacity-100' : 'max-h-0 opacity-0'
              }`}
            >
              <div className="p-2 space-y-1">
                {sortedLessons.map((lesson) => (
                  <LessonItem
                    key={lesson.id}
                    lesson={lesson}
                    isActive={lesson.id === currentLessonId}
                    onClick={() => onLessonClick(lesson.id)}
                  />
                ))}
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

