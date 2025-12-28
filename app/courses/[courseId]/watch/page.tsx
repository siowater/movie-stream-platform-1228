import { notFound } from 'next/navigation';
import { getCourseById } from '@/lib/data/getCourseById';
import CoursePlayer from '@/components/course/CoursePlayer';

interface VideoPlayerPageProps {
  params: Promise<{ courseId: string }>;
}

export default async function VideoPlayerPage({ params }: VideoPlayerPageProps) {
  const { courseId } = await params;
  const course = await getCourseById(courseId);

  if (!course) {
    notFound();
  }

  return <CoursePlayer course={course} />;
}

