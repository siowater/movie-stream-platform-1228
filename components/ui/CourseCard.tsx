import Link from 'next/link';
import Image from 'next/image';
import { Course } from '@/types';

interface CourseCardProps {
  course: Course;
}

export default function CourseCard({ course }: CourseCardProps) {
  const sectionCount = course.sections.length;
  const lessonCount = course.sections.reduce(
    (total, section) => total + section.lessons.length,
    0
  );

  return (
    <Link href={`/courses/${course.id}`}>
      <div className="group rounded-lg shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden bg-white cursor-pointer transform hover:-translate-y-1">
        <div className="relative w-full aspect-video overflow-hidden">
          <Image
            src={course.thumbnailUrl}
            alt={course.title}
            fill
            className="object-cover transition-transform duration-300 group-hover:scale-105"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
        </div>
        <div className="p-4">
          <h3 className="font-bold text-lg mb-2 text-gray-900 line-clamp-2 group-hover:text-indigo-600 transition-colors">
            {course.title}
          </h3>
          <p className="text-sm text-gray-600 mb-2">{course.instructor}</p>
          <div className="text-xs text-gray-500">
            {sectionCount}セクション • {lessonCount}レッスン
          </div>
        </div>
      </div>
    </Link>
  );
}

