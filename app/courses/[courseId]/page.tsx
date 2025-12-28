import { notFound } from 'next/navigation';
import { getCourseById } from '@/lib/data/getCourseById';
import CourseDetail from '@/components/course/CourseDetail';
import type { Metadata } from 'next';

interface CourseDetailPageProps {
  params: Promise<{ courseId: string }>;
}

export async function generateMetadata({
  params,
}: CourseDetailPageProps): Promise<Metadata> {
  const { courseId } = await params;
  const course = await getCourseById(courseId);

  if (!course) {
    return {
      title: 'コースが見つかりません',
    };
  }

  return {
    title: course.title,
    description: course.description,
  };
}

export default async function CourseDetailPage({ params }: CourseDetailPageProps) {
  const { courseId } = await params;
  const course = await getCourseById(courseId);

  if (!course) {
    notFound();
  }

  return <CourseDetail course={course} />;
}

