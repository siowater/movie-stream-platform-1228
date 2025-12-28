import { getCourses } from '@/lib/data/getCourses';
import CourseList from '@/components/course/CourseList';

export default async function Home() {
  const courses = await getCourses();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-gray-900 mb-2">
          コース一覧
        </h1>
        <p className="text-lg text-gray-600">
          様々なコースから選んで学習を始めましょう
        </p>
      </div>
      <CourseList courses={courses} />
    </div>
  );
}
